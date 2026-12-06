import { ICONS, resolveIcon, splitLeadingIcon } from '../../icons/icons'

/**
 * Clinical Line icon. `name` is an icon name ("brain") or an emoji ("🧠").
 * Colour follows the text colour unless `color` is given; size defaults to the
 * current font size so it can sit inline with text.
 */
export function Icon({ name, size = '1em', color, strokeWidth = 1.5, title, style, className, ...rest }) {
  const n = resolveIcon(name)
  if (!n) return name ? <span className={className} style={style}>{name}</span> : null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={{ display: 'inline-block', flexShrink: 0, verticalAlign: '-0.15em', color, ...style }}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : '') + ICONS[n] }}
      {...rest}
    />
  )
}

/**
 * Text that may start with an emoji marker ("🦴 Pelvic avulsions"): the
 * emoji is drawn as its icon, the rest as text.
 */
export function IconText({ text, size = '1.05em', gap = '0.4em', iconColor, iconStyle }) {
  const { icon, text: rest } = splitLeadingIcon(text)
  if (!icon) return <>{text}</>
  return (
    <>
      <Icon name={icon} size={size} color={iconColor} style={{ marginRight: gap, ...iconStyle }} />
      {rest}
    </>
  )
}

export default Icon
