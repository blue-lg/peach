"""独立 Python 环境中的 RapidOCR，标准输入输出采用逐批 JSON 协议。"""
from contextlib import redirect_stdout
import json
import sys


def read(engine, path):
    """单张图读不出只记在这一项，非零退出留给引擎本身不可用。"""
    try:
        return {'path': path, 'text': ' '.join(engine(path).txts or ()), 'error': ''}
    except Exception as error:
        return {'path': path, 'text': '', 'error': f'{type(error).__name__}: {error}'}


def main():
    with redirect_stdout(sys.stderr):
        from rapidocr import RapidOCR
        import onnxruntime
        if sys.argv[1:] == ['--self-check']:
            result = {'ok': True, 'onnxruntime': onnxruntime.__version__}
        else:
            request = json.load(sys.stdin)
            engine = RapidOCR(params=request['parameters'])
            result = [read(engine, path) for path in request['paths']]
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
