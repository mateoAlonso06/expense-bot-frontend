# CategoryIcon

Square tile with the icon of an expense category.

- `radius-sm`, fill `cat-<category>-bg`, 2.2px stroke in `cat-<category>-fg`.
- Sizes: `md` 44px (desktop rows), `sm` 40px (phone rows), `responsive` switches at 820px. The icon is 20px.
- Decorative (`aria-hidden`): always show the category name as text next to it.
- Unknown categories fall back to Otros before they reach this component.
