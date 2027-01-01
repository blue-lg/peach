import type { DOMAttributes, ReactElement, ReactNode } from 'react';
import {
  Header, Menu, MenuItem, MenuSection, MenuTrigger, Popover, Pressable, Text,
  type MenuItemProps, type PopoverProps,
} from 'react-aria-components';
import { MENU_ITEM, MENU_ITEM_ACTIVE, MENU_ITEMS_CONTAINER, MENU_POPOVER_SURFACE } from '@/components/base/dropdown/menu-styles';
import { cx } from '@/utils/cx';
import { useMovingSurface } from './use-moving-surface';

/** 按钮触发的动作菜单。
 *
 *  React Aria 的 `MenuTrigger` + `Menu` 给 menuitem 语义、方向键、首字母跳转、Esc 与焦点归还；
 *  面板与行取上游 `menu-styles`，与作品右键菜单同一套。触发键可以是 BoardUI `Button` 或原生按钮，
 *  经 `Pressable` 接上开合；`isOpen` 受控时由 `onOpenChange` 决定这次能不能打开。
 *  指针悬停沿用短菜单的滑动面；分了组的菜单由每个 `ActionMenuSection` 各自带一块（`surface={false}`）。 */
export function ActionMenu({
  trigger, label, isOpen, onOpenChange, placement = 'bottom end', panelClassName, className, surface = true, children,
}: {
  trigger: ReactElement<DOMAttributes<HTMLButtonElement>, string>;
  label: string;
  isOpen?: boolean;
  onOpenChange?(open: boolean): void;
  placement?: PopoverProps['placement'];
  /** 面板上的附加类，例如挂在岛外时补 `peach-react`。 */
  panelClassName?: string;
  /** 菜单列表上的附加类，例如宽度。 */
  className?: string;
  surface?: boolean;
  children: ReactNode;
}) {
  const host = useMovingSurface('hover');
  return <MenuTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
    <Pressable>{trigger}</Pressable>
    <Popover placement={placement} offset={4} className={cx(panelClassName, MENU_POPOVER_SURFACE)}>
      <Menu ref={surface ? host : undefined} aria-label={label} className={cx(MENU_ITEMS_CONTAINER, className)}>
        {children}
      </Menu>
    </Popover>
  </MenuTrigger>;
}

/** 菜单里的一行：可选前置图标、名称，以及名称下面一行说明。 */
export function ActionMenuItem({ icon, description, className, children, ...props }: Omit<MenuItemProps, 'children' | 'className'> & {
  icon?: ReactNode;
  description?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return <MenuItem {...props} textValue={props.textValue ?? (typeof children === 'string' ? children : undefined)}
    className={({ isFocused, isDisabled }) => cx(MENU_ITEM, 'text-body-2-medium',
      isFocused && MENU_ITEM_ACTIVE, isDisabled && 'cursor-not-allowed opacity-50', className)}>
    {icon}
    {description === undefined ? children : <span className="flex min-w-0 flex-col gap-1">
      <Text slot="label">{children}</Text>
      <Text slot="description" className="text-caption-1-regular text-text-secondary">{description}</Text>
    </span>}
  </MenuItem>;
}

/** 一组行。`title` 显示为组名并作为读屏名称；只要读屏名称时用 `aria-label`。 */
export function ActionMenuSection({ title, className, children, ...props }: {
  title?: ReactNode;
  'aria-label'?: string;
  className?: string;
  children: ReactNode;
} & { [data: `data-${string}`]: string | boolean | undefined }) {
  const host = useMovingSurface('hover');
  return <MenuSection {...props} ref={host} className={cx('flex flex-col gap-1', className)}>
    {title ? <Header className="px-2 py-1 text-caption-1-medium text-text-secondary">{title}</Header> : null}
    {children}
  </MenuSection>;
}
