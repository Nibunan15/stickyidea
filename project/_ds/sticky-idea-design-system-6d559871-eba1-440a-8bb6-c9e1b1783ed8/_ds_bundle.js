/* @ds-bundle: {"format":4,"namespace":"StickyIdeaDesignSystem_6d5598","components":[{"name":"Eyebrow","sourcePath":"components/brand/Eyebrow.jsx"},{"name":"GroupHeading","sourcePath":"components/brand/GroupHeading.jsx"},{"name":"HandNote","sourcePath":"components/brand/HandNote.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"StickyNote","sourcePath":"components/brand/StickyNote.jsx"},{"name":"Board","sourcePath":"components/core/Board.jsx"},{"name":"BrandCard","sourcePath":"components/core/BrandCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"CorkFrame","sourcePath":"components/core/CorkFrame.jsx"},{"name":"CtaBand","sourcePath":"components/core/CtaBand.jsx"},{"name":"FeatureList","sourcePath":"components/core/FeatureList.jsx"},{"name":"InfoRow","sourcePath":"components/core/InfoRow.jsx"},{"name":"Pin","sourcePath":"components/core/Pin.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"TextArea","sourcePath":"components/forms/TextArea.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput.jsx"},{"name":"Container","sourcePath":"components/layout/Container.jsx"},{"name":"PageHero","sourcePath":"components/layout/PageHero.jsx"},{"name":"Section","sourcePath":"components/layout/Section.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"About","sourcePath":"ui_kits/website/About.jsx"},{"name":"Contact","sourcePath":"ui_kits/website/Contact.jsx"},{"name":"Home","sourcePath":"ui_kits/website/Home.jsx"},{"name":"Portfolio","sourcePath":"ui_kits/website/Portfolio.jsx"},{"name":"Services","sourcePath":"ui_kits/website/Services.jsx"}],"sourceHashes":{"components/brand/Eyebrow.jsx":"f0d79f125c41","components/brand/GroupHeading.jsx":"efd077747ffc","components/brand/HandNote.jsx":"850d1926bbb4","components/brand/Logo.jsx":"1e706f4f934f","components/brand/StickyNote.jsx":"36c89e27eef1","components/core/Board.jsx":"0a0b17182f48","components/core/BrandCard.jsx":"d8e2e57d0146","components/core/Button.jsx":"52b7b5c83f79","components/core/Card.jsx":"537d9ddeb86c","components/core/Chip.jsx":"953bb557061e","components/core/CorkFrame.jsx":"edb045a45bf2","components/core/CtaBand.jsx":"ba5f65696f7e","components/core/FeatureList.jsx":"8390ce0df924","components/core/InfoRow.jsx":"54201c65086c","components/core/Pin.jsx":"d6f859235904","components/forms/Field.jsx":"ae248c80b953","components/forms/TextArea.jsx":"0677bdfa7eb2","components/forms/TextInput.jsx":"f0f1960e5d8e","components/layout/Container.jsx":"38fa24385ee7","components/layout/PageHero.jsx":"c0b5526a0372","components/layout/Section.jsx":"739e84eb0bdb","components/navigation/SiteFooter.jsx":"b130823fb5d8","components/navigation/SiteHeader.jsx":"d3aad03a2365","doc-page.js":"371bab66f42d","ui_kits/website/About.jsx":"df665a920b22","ui_kits/website/Contact.jsx":"6b20975079a8","ui_kits/website/Home.jsx":"75d72ace4816","ui_kits/website/Portfolio.jsx":"5ef14ce81b6c","ui_kits/website/Services.jsx":"ac042dfb1400"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.StickyIdeaDesignSystem_6d5598 = window.StickyIdeaDesignSystem_6d5598 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-eyebrow)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-eyebrow)',
      color: 'var(--text-subtle)',
      marginBottom: 'var(--space-10)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/brand/GroupHeading.jsx
try { (() => {
function GroupHeading({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-base)',
      textTransform: 'uppercase',
      letterSpacing: '.08em',
      color: 'var(--text-subtle)',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      margin: '0 0 var(--space-20)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { GroupHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/GroupHeading.jsx", error: String((e && e.message) || e) }); }

// components/brand/HandNote.jsx
try { (() => {
function HandNote({
  children,
  tone = 'muted',
  size = 'var(--text-hand-lg)',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: size,
      color: tone === 'accent' ? 'var(--text-accent)' : 'var(--text-muted)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { HandNote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/HandNote.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function Logo({
  href = 'index.html',
  label = 'Sticky Idea',
  size = 20,
  src = '../../assets/logo-mark.svg',
  showLabel = true,
  style
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-8)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: size,
      color: 'var(--text-primary)',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Sticky Idea",
    style: {
      height: size * 1.5,
      width: 'auto',
      display: 'block'
    }
  }), showLabel && label);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/StickyNote.jsx
try { (() => {
function StickyNote({
  children,
  color = 'yellow',
  tilt = -4,
  size = 'var(--text-note)',
  style
}) {
  const yellow = color === 'yellow';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: yellow ? 'var(--surface-note)' : 'var(--surface-card)',
      boxShadow: yellow ? 'var(--shadow-note)' : 'var(--shadow-note-white)',
      padding: 'var(--space-20) var(--space-24)',
      position: 'relative',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: size,
      lineHeight: 'var(--leading-note)',
      color: 'var(--text-primary)',
      transform: `rotate(${tilt}deg)`,
      ...style
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 0,
      height: 0,
      borderStyle: 'solid',
      borderWidth: '0 0 16px 16px',
      borderColor: `transparent transparent ${yellow ? 'var(--accent-deep)' : 'var(--si-fold-white)'} transparent`
    }
  }));
}
Object.assign(__ds_scope, { StickyNote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StickyNote.jsx", error: String((e && e.message) || e) }); }

// components/core/Board.jsx
try { (() => {
function Board({
  children,
  columns = 4,
  padding = 'var(--space-44)',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-board)',
      borderRadius: 'var(--radius-card)',
      padding,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: 'var(--pin-gap)'
    }
  }, children));
}
Object.assign(__ds_scope, { Board });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Board.jsx", error: String((e && e.message) || e) }); }

// components/core/BrandCard.jsx
try { (() => {
function BrandCard({
  mark,
  title,
  description,
  assets = [],
  index = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--space-28)',
      boxShadow: 'var(--shadow-card)',
      transform: `rotate(${index % 2 ? 0.8 : -0.8}deg)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      background: 'var(--accent)',
      borderRadius: 'var(--radius-icon)',
      marginBottom: 'var(--space-16)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 'var(--text-logo)'
    }
  }, mark), /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 var(--space-6)',
      fontSize: 'var(--text-h4)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 var(--space-16)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-8)',
      flexWrap: 'wrap'
    }
  }, assets.map(a => /*#__PURE__*/React.createElement("span", {
    key: a,
    style: {
      background: 'var(--surface-chip)',
      borderRadius: 'var(--radius-btn)',
      padding: '6px 12px',
      fontSize: 'var(--text-chip)',
      fontFamily: 'var(--font-mono)',
      color: 'var(--si-asset-ink)'
    }
  }, a))));
}
Object.assign(__ds_scope, { BrandCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/BrandCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  dark: {
    background: 'var(--si-ink)',
    color: 'var(--accent)',
    border: 'none'
  },
  outline: {
    background: 'transparent',
    color: 'var(--si-ink)',
    border: '2px solid var(--si-ink)'
  },
  accent: {
    background: 'var(--accent)',
    color: 'var(--si-ink)',
    border: 'none'
  }
};
function Button({
  variant = 'dark',
  size = 'md',
  as = 'a',
  href,
  type,
  onClick,
  children,
  style,
  ...rest
}) {
  const Tag = as;
  const sm = size === 'sm';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    type: type,
    onClick: onClick,
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      cursor: 'pointer',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      borderRadius: 'var(--radius-btn)',
      padding: sm ? '10px 20px' : '14px 28px',
      fontSize: sm ? 'var(--text-sm)' : 'var(--text-base)',
      ...VARIANTS[variant],
      ...style
    },
    onMouseEnter: e => e.currentTarget.style.opacity = 'var(--hover-opacity)',
    onMouseLeave: e => e.currentTarget.style.opacity = '1'
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function Card({
  children,
  tilt = 0,
  tone = 'paper',
  padding = 'var(--space-32)',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: tone === 'board' ? 'var(--surface-board)' : 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      padding,
      boxShadow: tone === 'board' ? 'none' : 'var(--shadow-card)',
      transform: tilt ? `rotate(${tilt}deg)` : undefined,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
function Chip({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--surface-chip)',
      borderRadius: 'var(--radius-btn)',
      padding: '6px 12px',
      fontSize: 'var(--text-chip)',
      fontFamily: 'var(--font-mono)',
      color: 'var(--si-asset-ink)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/CorkFrame.jsx
try { (() => {
function CorkFrame({
  tag,
  children,
  tilt = -1.5,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--space-26)',
      boxShadow: 'var(--shadow-frame)',
      transform: `rotate(${tilt}deg)`,
      ...style
    }
  }, tag ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 'var(--text-hand-md)',
      color: 'var(--text-accent)',
      marginBottom: 'var(--space-8)'
    }
  }, tag) : null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-body-loose)',
      margin: 0,
      color: 'var(--text-body-dense)'
    }
  }, children));
}
Object.assign(__ds_scope, { CorkFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/CorkFrame.jsx", error: String((e && e.message) || e) }); }

// components/core/CtaBand.jsx
try { (() => {
function CtaBand({
  heading,
  body,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-invert)',
      color: 'var(--surface-page)',
      borderRadius: 'var(--radius-band)',
      padding: 'var(--space-56) var(--space-40)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      ...style
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--accent)',
      fontSize: 'var(--text-h2)',
      lineHeight: 'var(--leading-h2)',
      margin: '0 0 var(--space-14)'
    }
  }, heading), body ? /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 'var(--measure-cta)',
      margin: '0 auto var(--space-26)',
      color: 'var(--text-on-invert)',
      fontSize: 'var(--text-md)',
      lineHeight: 'var(--leading-body)'
    }
  }, body) : null, children);
}
Object.assign(__ds_scope, { CtaBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/CtaBand.jsx", error: String((e && e.message) || e) }); }

// components/core/FeatureList.jsx
try { (() => {
function FeatureList({
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      ...style
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      padding: 'var(--space-14) 0',
      borderTop: '1px solid var(--border-hairline)',
      borderBottom: i === items.length - 1 ? '1px solid var(--border-hairline)' : undefined,
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-tight)'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      display: 'block',
      marginBottom: 'var(--space-4)'
    }
  }, it.title), it.body)));
}
Object.assign(__ds_scope, { FeatureList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FeatureList.jsx", error: String((e && e.message) || e) }); }

// components/core/InfoRow.jsx
try { (() => {
function InfoRow({
  icon,
  label,
  value,
  note,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-14)',
      marginBottom: 'var(--space-22)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      background: 'var(--accent)',
      borderRadius: 'var(--radius-input)',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 'var(--text-base)'
    }
  }, icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: {
      display: 'block',
      fontSize: 'var(--text-sm)',
      marginBottom: 'var(--space-2)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm-2)',
      color: 'var(--text-muted)'
    }
  }, value), note ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-eyebrow)',
      color: 'var(--text-subtle)',
      marginTop: 'var(--space-6)'
    }
  }, note) : null));
}
Object.assign(__ds_scope, { InfoRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/InfoRow.jsx", error: String((e && e.message) || e) }); }

// components/core/Pin.jsx
try { (() => {
const TILTS = [-1.4, 1.3, -1, 1.8, -1.6, 0.8, -0.9, 1.2];
function Pin({
  title,
  note,
  index = 0,
  style
}) {
  const yellow = [1, 3, 6].includes(index % 8);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: yellow ? 'var(--surface-note)' : 'var(--surface-card)',
      padding: 'var(--space-22) var(--space-18)',
      borderRadius: 'var(--radius-note)',
      boxShadow: 'var(--shadow-pin)',
      transform: `rotate(${TILTS[index % TILTS.length]}deg)`,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      ...style
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      display: 'block',
      marginBottom: 'var(--space-6)',
      fontSize: 'var(--text-base)'
    }
  }, title), note ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: yellow ? 'var(--si-asset-ink)' : 'var(--text-muted)',
      fontSize: 'var(--text-xs)'
    }
  }, note) : null);
}
Object.assign(__ds_scope, { Pin });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pin.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function Field({
  label,
  htmlFor,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: style
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      display: 'block',
      fontSize: 'var(--text-xs)',
      fontWeight: 500,
      margin: '0 0 var(--space-6)',
      color: 'var(--text-muted)'
    }
  }, label), children);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextArea.jsx
try { (() => {
function TextArea({
  id,
  placeholder,
  value,
  onChange,
  rows,
  style
}) {
  return /*#__PURE__*/React.createElement("textarea", {
    id: id,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    rows: rows,
    style: {
      width: '100%',
      padding: '12px 14px',
      border: '1px solid var(--border-input)',
      borderRadius: 'var(--radius-input)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      marginBottom: 'var(--space-18)',
      background: 'var(--surface-input)',
      color: 'var(--text-primary)',
      minHeight: 120,
      resize: 'vertical',
      ...style
    }
  });
}
Object.assign(__ds_scope, { TextArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextArea.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextInput.jsx
try { (() => {
function TextInput({
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("input", {
    id: id,
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    style: {
      width: '100%',
      padding: '12px 14px',
      border: '1px solid var(--border-input)',
      borderRadius: 'var(--radius-input)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      marginBottom: 'var(--space-18)',
      background: 'var(--surface-input)',
      color: 'var(--text-primary)',
      ...style
    }
  });
}
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/layout/Container.jsx
try { (() => {
function Container({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--container-pad)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Container });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Container.jsx", error: String((e && e.message) || e) }); }

// components/layout/PageHero.jsx
try { (() => {
function PageHero({
  eyebrow,
  title,
  children,
  align = 'left',
  style
}) {
  const centered = align === 'center';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-70) 0 var(--space-40)',
      maxWidth: centered ? undefined : 'var(--measure-copy)',
      textAlign: centered ? 'center' : 'left',
      ...style
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-eyebrow)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-eyebrow)',
      color: 'var(--text-subtle)',
      marginBottom: 'var(--space-10)'
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-h1)',
      lineHeight: 'var(--leading-h1)',
      margin: '0 0 var(--space-16)'
    }
  }, title), children ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-lead)',
      lineHeight: 'var(--leading-body-loose)',
      color: 'var(--text-body)',
      margin: 0
    }
  }, children) : null);
}
Object.assign(__ds_scope, { PageHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PageHero.jsx", error: String((e && e.message) || e) }); }

// components/layout/Section.jsx
try { (() => {
function Section({
  children,
  y = 'var(--section-y)',
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: `${y} 0`,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Section });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Section.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
const FOOTER_NAV = [{
  label: 'Home',
  href: 'index.html'
}, {
  label: 'Services',
  href: 'services.html'
}, {
  label: 'Portfolio',
  href: 'portfolio.html'
}, {
  label: 'About',
  href: 'about.html'
}, {
  label: 'Contact',
  href: 'contact.html'
}];
function SiteFooter({
  links = FOOTER_NAV.slice(1),
  tagline = 'Making Brands Unforgettable. AI-Powered. Creativity-Led. Results-Driven.',
  onNavigate,
  style
}) {
  const go = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: 'var(--space-50) 0 var(--space-40)',
      borderTop: '1px solid var(--border-hairline)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 'var(--space-30)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    href: "index.html"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-28)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.href,
    href: l.href,
    onClick: e => go(e, l.href),
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, l.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-30)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-subtle)',
      fontFamily: 'var(--font-mono)'
    }
  }, tagline)));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
const LINKS = [{
  label: 'Home',
  href: 'index.html'
}, {
  label: 'Services',
  href: 'services.html'
}, {
  label: 'Portfolio',
  href: 'portfolio.html'
}, {
  label: 'About',
  href: 'about.html'
}, {
  label: 'Contact',
  href: 'contact.html'
}];
function SiteHeader({
  links = LINKS,
  active,
  onNavigate,
  cta = "Let's talk",
  ctaHref = 'contact.html',
  style
}) {
  const go = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--header-scrim)',
      backdropFilter: 'blur(var(--blur-header))',
      borderBottom: '1px solid var(--border-header)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-20) 0'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    href: links[0] ? links[0].href : '#'
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--nav-gap)',
      fontSize: 'var(--text-base)',
      fontWeight: 500
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.href,
    href: l.href,
    onClick: e => go(e, l.href),
    style: {
      color: active === l.href ? 'var(--accent-deep)' : 'var(--text-primary)',
      textDecoration: 'none'
    }
  }, l.label))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    href: ctaHref,
    onClick: e => go(e, ctaHref)
  }, cta))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "doc-page.js", error: String((e && e.message) || e) }); }

// ui_kits/website/About.jsx
try { (() => {
function About({
  go
}) {
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "About us",
    title: "Making brands unforgettable, one idea at a time.",
    style: {
      padding: 'var(--space-70) 0 0'
    }
  }, "We combine creativity, strategy, artificial intelligence, and data-driven insight to deliver marketing that creates measurable business impact."), /*#__PURE__*/React.createElement(Section, {
    y: "var(--space-50)",
    style: {
      maxWidth: 'var(--measure-copy)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      marginBottom: 'var(--space-24)'
    }
  }, /*#__PURE__*/React.createElement(StickyNote, {
    size: "var(--text-note-inline)",
    tilt: -2
  }, "Our story")), ['Every successful brand starts with an idea. Sticky Idea was founded with a simple vision — to help businesses communicate their story in a way that inspires, connects, and drives results.', 'We recognised that modern businesses need more than creative designs or social media posts. They need an integrated marketing partner that understands branding, technology, consumer behaviour, and business strategy. That\'s why we built an agency that combines human creativity with the power of artificial intelligence to deliver smarter, faster, and more effective marketing solutions.', 'Today, we work with businesses across industries, helping them build stronger brands, create engaging content, and grow through innovative marketing strategies. Our commitment is simple: create work that not only looks exceptional but also delivers measurable business growth.'].map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 'var(--leading-story)',
      color: 'var(--text-body-dense)',
      margin: '0 0 var(--space-20)'
    }
  }, p))), /*#__PURE__*/React.createElement(Section, {
    y: "var(--space-50)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-28)'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tilt: -1
  }, /*#__PURE__*/React.createElement(HandNote, {
    tone: "accent",
    size: "var(--text-hand-sm)",
    style: {
      marginBottom: 'var(--space-10)'
    }
  }, "our vision"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-body-loose)',
      color: 'var(--text-body-dense)',
      margin: 0
    }
  }, "To become one of the world's leading AI-powered integrated marketing agencies, empowering businesses to build iconic brands through creativity, innovation, and intelligent technology.")), /*#__PURE__*/React.createElement(Card, {
    tilt: 1
  }, /*#__PURE__*/React.createElement(HandNote, {
    tone: "accent",
    size: "var(--text-hand-sm)",
    style: {
      marginBottom: 'var(--space-10)'
    }
  }, "our mission"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-body-loose)',
      color: 'var(--text-body-dense)',
      margin: 0
    }
  }, "To combine human creativity with artificial intelligence to deliver integrated marketing solutions that strengthen brands, create meaningful customer connections, and drive measurable business growth \u2014 for businesses of every size.")))), /*#__PURE__*/React.createElement(Section, {
    y: "var(--space-50)"
  }, /*#__PURE__*/React.createElement(CtaBand, {
    heading: "Ready to write your story?",
    body: "Let's talk about where your brand is today, and where an integrated, AI-powered strategy can take it."
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    href: "contact.html",
    onClick: e => {
      e.preventDefault();
      go('contact.html');
    }
  }, "Get in touch"))));
}
Object.assign(__ds_scope, { About });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
function Contact() {
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "Let's build your brand",
    title: "Tell us about your idea.",
    style: {
      padding: 'var(--space-70) 0 var(--space-40)',
      maxWidth: 640
    }
  }, "Share a few details and our team will get back to you to plan your brand's next chapter."), /*#__PURE__*/React.createElement(Section, {
    y: "var(--space-20)",
    style: {
      paddingBottom: 'var(--space-60)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: 'var(--space-40)'
    }
  }, /*#__PURE__*/React.createElement(Card, null, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-14)'
    }
  }, /*#__PURE__*/React.createElement(StickyNote, {
    size: "var(--text-note-inline)",
    tilt: -2,
    style: {
      justifySelf: 'start'
    }
  }, "Pinned it."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-body-loose)',
      color: 'var(--text-body-dense)',
      margin: 0
    }
  }, "Thanks \u2014 we'll be in touch shortly to talk through your brand."), /*#__PURE__*/React.createElement(Button, {
    as: "button",
    variant: "outline",
    onClick: () => setSent(false),
    style: {
      justifySelf: 'start'
    }
  }, "Send another")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement(Field, {
    htmlFor: "name",
    label: "Your name"
  }, /*#__PURE__*/React.createElement(TextInput, {
    id: "name",
    placeholder: "Full name"
  })), /*#__PURE__*/React.createElement(Field, {
    htmlFor: "company",
    label: "Company"
  }, /*#__PURE__*/React.createElement(TextInput, {
    id: "company",
    placeholder: "Business or brand name"
  })), /*#__PURE__*/React.createElement(Field, {
    htmlFor: "email",
    label: "Email"
  }, /*#__PURE__*/React.createElement(TextInput, {
    id: "email",
    type: "email",
    placeholder: "name@company.com"
  })), /*#__PURE__*/React.createElement(Field, {
    htmlFor: "message",
    label: "What are you looking to build?"
  }, /*#__PURE__*/React.createElement(TextArea, {
    id: "message",
    placeholder: "Tell us a little about your brand and goals"
  })), /*#__PURE__*/React.createElement(Button, {
    as: "button",
    type: "submit"
  }, "Send message"))), /*#__PURE__*/React.createElement(Card, {
    tone: "board",
    tilt: -1
  }, /*#__PURE__*/React.createElement(InfoRow, {
    icon: "P",
    label: "Phone",
    value: "[ add phone number ]"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "E",
    label: "Email",
    value: "[ add email address ]"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "W",
    label: "Website",
    value: "[ add website URL ]"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "L",
    label: "Location",
    value: "Tamil Nadu, India"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    icon: "IG",
    label: "Instagram",
    value: "[ add Instagram handle ]",
    note: "QR code placeholder \u2014 swap in your Instagram QR image here",
    style: {
      marginBottom: 0
    }
  })))));
}
Object.assign(__ds_scope, { Contact });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function Home({
  go
}) {
  const services = [{
    title: 'Brand & identity',
    note: 'Strategy, logo design, guidelines'
  }, {
    title: 'Content & production',
    note: 'Photography, video, reels, podcasts'
  }, {
    title: 'Digital marketing',
    note: 'Social, SEO, Google & Meta ads'
  }, {
    title: 'Influencer & PR',
    note: 'Collaborations, public relations'
  }, {
    title: 'Performance marketing',
    note: 'Lead generation, campaign optimisation'
  }, {
    title: 'Media planning',
    note: 'Digital, print, TV, radio, cinema, outdoor'
  }, {
    title: 'Event promotions',
    note: 'Launches, activations, sponsorships'
  }, {
    title: 'AI-powered insight',
    note: 'Trend analysis, data-driven strategy'
  }];
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-74) 0 var(--space-40)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 'var(--space-16)',
      flexWrap: 'wrap',
      marginBottom: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement(StickyNote, {
    tilt: -4
  }, "MAKE"), /*#__PURE__*/React.createElement(StickyNote, {
    color: "white",
    tilt: 2
  }, "YOUR"), /*#__PURE__*/React.createElement(StickyNote, {
    tilt: -2
  }, "BRAND")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(StickyNote, {
    color: "white",
    tilt: 3,
    size: "var(--text-note-2)"
  }, "STICK.")), /*#__PURE__*/React.createElement(HandNote, {
    style: {
      marginTop: 'var(--space-26)'
    }
  }, "\u2014 an idea worth pinning up \u2014"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 'var(--measure-lead)',
      margin: 'var(--space-18) auto var(--space-32)',
      fontSize: 'var(--text-lead)',
      lineHeight: 'var(--leading-body)',
      color: 'var(--text-body)'
    }
  }, "Sticky Idea is an AI-powered integrated marketing agency that helps businesses build strong brands, connect with the right audience, and achieve sustainable growth."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-14)',
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    href: "contact.html",
    onClick: e => {
      e.preventDefault();
      go('contact.html');
    }
  }, "Start a project"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    href: "portfolio.html",
    onClick: e => {
      e.preventDefault();
      go('portfolio.html');
    }
  }, "See our work"))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(Eyebrow, null, "What we do"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-h2)',
      lineHeight: 'var(--leading-h2)',
      margin: '0 0 var(--space-18)'
    }
  }, "Everything a brand needs, under one roof."), /*#__PURE__*/React.createElement(Board, {
    columns: 4,
    style: {
      marginTop: 'var(--space-28)'
    }
  }, services.map((s, i) => /*#__PURE__*/React.createElement(Pin, {
    key: s.title,
    index: i,
    title: s.title,
    note: s.note
  })))), /*#__PURE__*/React.createElement(Section, {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-50)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Why choose us"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-h2)',
      lineHeight: 'var(--leading-h2)',
      margin: '0 0 var(--space-18)'
    }
  }, "Marketing that does more than create awareness."), /*#__PURE__*/React.createElement(FeatureList, {
    items: [{
      title: 'One integrated team',
      body: 'Reduce the need to coordinate between multiple agencies.'
    }, {
      title: 'AI-powered approach',
      body: 'Understand trends, analyse behaviour, and optimise campaigns without losing creativity.'
    }, {
      title: 'Consistent across every platform',
      body: 'Every campaign is planned so your brand speaks with one voice.'
    }, {
      title: 'A long-term partner',
      body: 'We measure success by your growth, not just deliverables.'
    }]
  })), /*#__PURE__*/React.createElement(CorkFrame, {
    tag: "pinned up in the studio \u2014"
  }, "\"Every successful brand starts with an idea. We built Sticky Idea to combine human creativity with artificial intelligence \u2014 so marketing is smarter, faster, and genuinely effective.\"")), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(CtaBand, {
    heading: "Let's build a brand that sticks.",
    body: "Whether you're a startup, a growing company, or an established enterprise \u2014 we're ready to be your strategic marketing partner."
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    href: "contact.html",
    onClick: e => {
      e.preventDefault();
      go('contact.html');
    }
  }, "Start a project"))));
}
Object.assign(__ds_scope, { Home });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Portfolio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BRANDS = [{
  mark: 'BB',
  title: 'Balle Balle Punjabi Dhaba',
  description: 'A complete restaurant identity built end to end — logo system, stationery, in-store collateral and menu design across veg and non-veg ranges.',
  assets: ['Logo', 'Business card', 'Standee', 'Menu']
}, {
  mark: 'ME',
  title: 'Magizhchi Events',
  description: 'A full campaign system across weddings, ceremonies and corporate events — every creative built to one identity, plus a festive content calendar.',
  assets: ['Campaign', 'Social series', 'Content calendar']
}, {
  mark: 'SM',
  title: "Shanthi Ma's Pharmacy",
  description: 'A bilingual healthcare identity and launch campaign — logo system, stationery, grand-opening collateral and out-of-home.',
  assets: ['Bilingual logo', 'Visiting card', 'Launch', 'OOH']
}, {
  mark: 'PP',
  title: 'Prathap Palace',
  description: 'A gold-on-dark banquet identity carried across launch campaign, venue signage, guest collateral and merchandise.',
  assets: ['Identity', 'Signage', 'Merchandise']
}, {
  mark: 'UF',
  title: 'Urban Foodtopia',
  description: "India's first integrated food court and EV charging hub — positioning, proposition and investment case designed as a pitch deck.",
  assets: ['Positioning', 'Pitch deck']
}, {
  mark: 'VA',
  title: "VEP Builders & Ajay's Realty",
  description: 'Identity, stationery and sector marketing for two Chennai property businesses.',
  assets: ['Logo', 'Visiting card', 'Sector flyer']
}];
function Portfolio({
  go
}) {
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "Portfolio 2026",
    title: "Brands we've helped stick.",
    style: {
      padding: 'var(--space-70) 0 var(--space-30)'
    }
  }, "A look at complete brand identities we've built \u2014 logo, business card, social, print and more, all working as one system."), /*#__PURE__*/React.createElement(Section, {
    y: "30px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap)'
    }
  }, BRANDS.map((b, i) => /*#__PURE__*/React.createElement(BrandCard, _extends({
    key: b.mark,
    index: i
  }, b))))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 'var(--space-70) 0'
    }
  }, /*#__PURE__*/React.createElement(HandNote, {
    tone: "accent",
    style: {
      marginBottom: 'var(--space-10)'
    }
  }, "we have more designs to showcase."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-h2-closing)',
      maxWidth: 640,
      margin: '0 auto var(--space-14)',
      lineHeight: 'var(--leading-h2-loose)'
    }
  }, "But every great brand starts with a story. Let's create yours."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 'var(--text-base)',
      marginBottom: 'var(--space-26)'
    }
  }, "Get in touch and we'll walk you through a fuller look at our recent work."), /*#__PURE__*/React.createElement(Button, {
    href: "contact.html",
    onClick: e => {
      e.preventDefault();
      go('contact.html');
    }
  }, "Start a project")));
}
Object.assign(__ds_scope, { Portfolio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Portfolio.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
const GROUPS = [{
  heading: 'Brand & creative',
  items: [{
    title: 'Brand strategy & identity',
    note: 'Positioning, guidelines, naming'
  }, {
    title: 'Logo development',
    note: 'Distinct, ownable marks'
  }, {
    title: 'Content creation',
    note: 'Copy, design, campaigns'
  }]
}, {
  heading: 'Production',
  items: [{
    title: 'Instagram reels',
    note: 'Short-form video production'
  }, {
    title: 'Photography & videography',
    note: 'Product, brand, event coverage'
  }, {
    title: 'Podcast production',
    note: 'Recording, editing, distribution'
  }]
}, {
  heading: 'Digital & performance',
  items: [{
    title: 'Social media management',
    note: 'Planning, posting, community'
  }, {
    title: 'Performance marketing',
    note: 'Lead generation, conversion'
  }, {
    title: 'SEO',
    note: 'Search visibility & ranking'
  }, {
    title: 'Google Ads',
    note: 'Search & display campaigns'
  }, {
    title: 'Meta Ads',
    note: 'Facebook & Instagram campaigns'
  }, {
    title: 'Influencer marketing',
    note: 'Creator & celebrity collaborations'
  }]
}, {
  heading: 'PR & traditional media',
  items: [{
    title: 'Public relations',
    note: 'Media relations, reputation'
  }, {
    title: 'Event promotions',
    note: 'Launches & activations'
  }, {
    title: 'Media planning',
    note: 'Digital, print, TV, radio, cinema, outdoor'
  }]
}];
function Services({
  go
}) {
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "What we do",
    title: "End-to-end marketing, pinned to one board.",
    style: {
      padding: 'var(--space-70) 0 var(--space-20)'
    }
  }, "We provide everything a brand needs under one roof \u2014 from identity and content to performance marketing and traditional advertising \u2014 integrated with AI-powered insight."), GROUPS.map(g => /*#__PURE__*/React.createElement(Section, {
    key: g.heading,
    y: "36px"
  }, /*#__PURE__*/React.createElement(GroupHeading, null, g.heading), /*#__PURE__*/React.createElement(Board, {
    columns: 3,
    padding: "var(--space-40)"
  }, g.items.map((s, i) => /*#__PURE__*/React.createElement(Pin, {
    key: s.title,
    index: i % 3 === 1 ? 1 : i,
    title: s.title,
    note: s.note
  }))))), /*#__PURE__*/React.createElement(Section, {
    y: "36px"
  }, /*#__PURE__*/React.createElement(CtaBand, {
    heading: "Not sure where to start?",
    body: "Tell us about your brand \u2014 we'll map out which services will move the needle first."
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    href: "contact.html",
    onClick: e => {
      e.preventDefault();
      go('contact.html');
    }
  }, "Book a consultation"))));
}
Object.assign(__ds_scope, { Services });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.GroupHeading = __ds_scope.GroupHeading;

__ds_ns.HandNote = __ds_scope.HandNote;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.StickyNote = __ds_scope.StickyNote;

__ds_ns.Board = __ds_scope.Board;

__ds_ns.BrandCard = __ds_scope.BrandCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.CorkFrame = __ds_scope.CorkFrame;

__ds_ns.CtaBand = __ds_scope.CtaBand;

__ds_ns.FeatureList = __ds_scope.FeatureList;

__ds_ns.InfoRow = __ds_scope.InfoRow;

__ds_ns.Pin = __ds_scope.Pin;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.TextArea = __ds_scope.TextArea;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.Container = __ds_scope.Container;

__ds_ns.PageHero = __ds_scope.PageHero;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.About = __ds_scope.About;

__ds_ns.Contact = __ds_scope.Contact;

__ds_ns.Home = __ds_scope.Home;

__ds_ns.Portfolio = __ds_scope.Portfolio;

__ds_ns.Services = __ds_scope.Services;

})();
