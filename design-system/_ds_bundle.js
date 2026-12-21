/* @ds-bundle: {"format":4,"namespace":"GleesonHomesDesignSystem_ad0648","components":[{"name":"MediaSplit","sourcePath":"components/content/MediaSplit.jsx"},{"name":"StatCircle","sourcePath":"components/content/StatCircle.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Accordion","sourcePath":"components/navigation/Accordion.jsx"},{"name":"NavMenu","sourcePath":"components/navigation/NavMenu.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"DevelopmentCard","sourcePath":"components/property/DevelopmentCard.jsx"}],"sourceHashes":{"components/content/MediaSplit.jsx":"3debf29c05ea","components/content/StatCircle.jsx":"cf68a0cc36fd","components/core/Badge.jsx":"ef722f613dee","components/core/Button.jsx":"a90ad8602280","components/core/Card.jsx":"e1cb3c90d05d","components/core/Icon.jsx":"32e4585fd9df","components/core/IconButton.jsx":"7bafd6372a77","components/core/Tag.jsx":"ee5038999b6f","components/feedback/Dialog.jsx":"447197d5595d","components/feedback/Toast.jsx":"7bdc40a696f6","components/feedback/Tooltip.jsx":"8866436874d9","components/forms/Checkbox.jsx":"d6e34e005bac","components/forms/Input.jsx":"2ab979899633","components/forms/Radio.jsx":"b79f1ecb9975","components/forms/Select.jsx":"48c6b6a6554c","components/forms/Switch.jsx":"bc3ea6274eca","components/navigation/Accordion.jsx":"fe9960cfdd83","components/navigation/NavMenu.jsx":"4d771ba80a55","components/navigation/Tabs.jsx":"d4a0a0d52a5e","components/property/DevelopmentCard.jsx":"ad60ffb90b36","ui_kits/consultation/ConsultApp.jsx":"f20e9dc10726","ui_kits/consultation/ConsultFeedback.jsx":"868912d29ade","ui_kits/consultation/ConsultHome.jsx":"30ca15542279","ui_kits/consultation/ConsultPages.jsx":"5eaad0e92cb1","ui_kits/consultation/ConsultProposals.jsx":"ade0331a2614","ui_kits/consultation/ConsultSections.jsx":"f7160a527230","ui_kits/consultation/ConsultSitePage.jsx":"bda003ec9a33","ui_kits/website/CommunityPage.jsx":"2e9323b495be","ui_kits/website/DevelopmentPage.jsx":"3e287894743e","ui_kits/website/Footer.jsx":"1800bf137cf4","ui_kits/website/Header.jsx":"29b9592d49af","ui_kits/website/HomePage.jsx":"934ac307ac07"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GleesonHomesDesignSystem_ad0648 = window.GleesonHomesDesignSystem_ad0648 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/MediaSplit.jsx
try { (() => {
function MediaSplit({
  image,
  imageAlt = '',
  imageSide = 'left',
  tone = 'white',
  title,
  accentTitle = false,
  children,
  style
}) {
  const bg = tone === 'mist' ? 'var(--surface-mist)' : '#fff';
  const media = /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 420px',
      minHeight: 360,
      position: 'relative',
      background: 'var(--gl-stone-100)'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      color: 'var(--text-subtle)'
    }
  }, "Lifestyle photo"));
  const text = /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 420px',
      padding: 'clamp(40px,5vw,72px) clamp(24px,4vw,52px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 16,
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--gl-forest-900)'
    }
  }, title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 500,
      lineHeight: 1.25,
      color: accentTitle ? 'var(--text-accent)' : 'var(--text-heading)',
      margin: 0,
      textWrap: 'pretty'
    }
  }, title), children);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      flexDirection: imageSide === 'right' ? 'row-reverse' : 'row',
      background: bg,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, media, text);
}
Object.assign(__ds_scope, { MediaSplit });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/MediaSplit.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const T = {
  brand: ['var(--gl-green-500)', 'var(--gl-forest-900)'],
  forest: ['var(--gl-forest-900)', '#fff'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  error: ['var(--status-error-bg)', 'var(--status-error)'],
  neutral: ['var(--surface-sunken)', 'var(--text-muted)']
};
function Badge({
  tone = 'brand',
  children,
  style
}) {
  const [bg, fg] = T[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 24,
      padding: '0 10px',
      borderRadius: 'var(--radius-sm)',
      background: bg,
      color: fg,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '.04em',
      textTransform: 'uppercase',
      fontFamily: 'var(--font-body)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  padding = 24,
  elevated,
  tone = 'default',
  interactive,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const bg = tone === 'muted' ? 'var(--surface-muted)' : tone === 'inverse' ? 'var(--surface-inverse)' : tone === 'accent' ? 'var(--surface-accent-soft)' : 'var(--surface-card)';
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false)
  }, rest, {
    style: {
      background: bg,
      color: tone === 'inverse' ? '#fff' : undefined,
      borderRadius: 'var(--radius-md)',
      border: tone === 'default' && !elevated ? '1px solid var(--border-default)' : 'none',
      boxShadow: elevated || interactive && h ? h && interactive ? 'var(--shadow-lg)' : 'var(--shadow-md)' : 'none',
      padding,
      overflow: 'hidden',
      transition: 'box-shadow var(--dur-slow) var(--ease-standard), transform var(--dur-slow) var(--ease-standard)',
      transform: interactive && h ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : undefined,
      boxSizing: 'border-box',
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = `https://unpkg.com/lucide-static@0.460.0/icons/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: `url(${url}) center/contain no-repeat`,
      mask: `url(${url}) center/contain no-repeat`,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/StatCircle.jsx
try { (() => {
function StatCircle({
  icon,
  image,
  value,
  label,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      fontFamily: 'var(--font-body)',
      color: 'var(--gl-forest-900)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 88,
      height: 88,
      borderRadius: '50%',
      border: '2px solid var(--gl-forest-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: 62,
      height: 62
    }
  }) : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon || 'leaf',
    size: 30,
    color: "var(--gl-mint-500)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      lineHeight: 1.1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.5,
      marginTop: 6,
      textWrap: 'pretty'
    }
  }, label)));
}
Object.assign(__ds_scope, { StatCircle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatCircle.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  primary: {
    background: 'var(--gl-forest-900)',
    color: '#fff',
    border: 'none'
  },
  accent: {
    background: '#89c784',
    color: '#fff',
    border: 'none'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--gl-forest-900)',
    border: 'none',
    boxShadow: 'inset 0 0 0 2px var(--gl-forest-900)'
  },
  inverse: {
    background: '#fff',
    color: 'var(--gl-forest-900)',
    border: 'none'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--gl-forest-900)',
    border: 'none'
  },
  brand: {
    background: 'var(--gl-green-500)',
    color: '#fff',
    border: 'none'
  },
  onDark: {
    background: '#406c64',
    color: '#fff',
    border: 'none'
  },
  slate: {
    background: 'var(--gl-slate-600)',
    color: '#fff',
    border: 'none'
  }
};
const H = {
  primary: {
    background: '#dee1e2',
    color: '#fff',
    boxShadow: 'var(--shadow-md)'
  },
  accent: {
    background: 'var(--gl-forest-900)'
  },
  secondary: {
    background: 'var(--gl-forest-900)',
    color: '#fff'
  },
  inverse: {
    background: 'var(--gl-green-100)'
  },
  ghost: {
    background: 'var(--gl-green-50)'
  },
  slate: {
    background: '#4b565e'
  },
  brand: {},
  onDark: {
    background: '#fff',
    color: 'var(--gl-forest-900)',
    boxShadow: '0 4px 14px rgba(0,0,0,.25)'
  }
};
const S = {
  sm: {
    height: 30,
    padding: '0 16px',
    fontSize: 13
  },
  md: {
    height: 40,
    padding: '0 28px',
    fontSize: 16
  },
  lg: {
    height: 52,
    padding: '0 36px',
    fontSize: 18
  }
};
const DIS = {
  accent: {
    background: '#c4e3c1',
    color: '#fff'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth,
  disabled,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false)
  }, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base), transform var(--dur-fast)',
      width: fullWidth ? '100%' : undefined,
      whiteSpace: 'nowrap',
      outline: 'none',
      boxSizing: 'border-box',
      ...S[size],
      ...V[variant],
      ...(h && !disabled ? H[variant] : null),
      transform: p && !disabled ? 'scale(.98)' : h && !disabled && variant === 'brand' ? 'scale(1.06)' : 'none',
      ...(disabled ? DIS[variant] || {
        background: 'var(--gl-mist-100)',
        color: '#fff',
        boxShadow: 'var(--shadow-md)'
      } : null),
      ...style
    }
  }), iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: size === 'sm' ? 16 : 18
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: size === 'sm' ? 16 : 18
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  variant = 'outline',
  size = 44,
  active,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const base = variant === 'solid' ? {
    background: 'var(--gl-forest-900)',
    color: '#fff',
    border: 'none'
  } : variant === 'plain' ? {
    background: h ? 'var(--gl-green-50)' : 'transparent',
    color: 'var(--gl-forest-900)',
    border: 'none'
  } : {
    background: h ? 'var(--gl-green-50)' : '#fff',
    color: 'var(--gl-forest-900)',
    border: '1px solid var(--border-strong)'
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false)
  }, rest, {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background var(--dur-base)',
      padding: 0,
      ...base,
      ...(active ? {
        color: 'var(--gl-green-700)'
      } : null),
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.45)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  icon,
  selected,
  onClick,
  onRemove,
  children,
  style
}) {
  const interactive = !!onClick;
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 34,
      padding: '0 14px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + (selected ? 'var(--gl-forest-900)' : 'var(--border-strong)'),
      background: selected ? 'var(--gl-forest-900)' : '#fff',
      color: selected ? '#fff' : 'var(--text-body)',
      fontSize: 14,
      fontWeight: 500,
      cursor: interactive ? 'pointer' : 'default',
      fontFamily: 'var(--font-body)',
      transition: 'all var(--dur-base)',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  }), children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'inline-flex',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
  width = 520,
  inline
}) {
  if (!open) return null;
  const panel = /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: '100%',
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-body)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '20px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-heading)'
    }
  }, title), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    variant: "plain",
    size: 40,
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 24px 24px',
      color: 'var(--text-body)',
      lineHeight: 1.6
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 12,
      padding: '16px 24px',
      background: 'var(--surface-muted)',
      borderTop: '1px solid var(--border-default)'
    }
  }, footer));
  if (inline) return panel;
  return /*#__PURE__*/React.createElement("div", {
    onClick: e => e.target === e.currentTarget && onClose && onClose(),
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,59,47,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      zIndex: 1000
    }
  }, panel);
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const I = {
  success: ['circle-check', 'var(--gl-green-500)'],
  error: ['circle-alert', '#f08a7e'],
  info: ['info', '#fff']
};
function Toast({
  tone = 'success',
  title,
  children,
  onClose,
  style
}) {
  const [ic, col] = I[tone];
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 380,
      maxWidth: '100%',
      padding: '14px 16px',
      background: 'var(--gl-forest-900)',
      color: '#fff',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-body)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic,
    size: 22,
    color: col
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      opacity: 0.85,
      marginTop: 2
    }
  }, children)), onClose && /*#__PURE__*/React.createElement("span", {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 18
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  children,
  placement = 'top',
  open
}) {
  const [h, setH] = React.useState(false);
  const show = open ?? h;
  const pos = placement === 'bottom' ? {
    top: '100%',
    marginTop: 8
  } : {
    bottom: '100%',
    marginBottom: 8
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, show && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      ...pos,
      background: 'var(--gl-forest-900)',
      color: '#fff',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 500,
      lineHeight: 1.4,
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-md)',
      zIndex: 10,
      pointerEvents: 'none'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  value,
  style
}) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    name: name,
    value: value,
    checked: on,
    disabled: disabled,
    onChange: e => {
      setC(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      borderRadius: 'var(--radius-sm)',
      border: '2px solid ' + (on ? 'var(--gl-forest-900)' : 'var(--border-strong)'),
      background: on ? 'var(--gl-forest-900)' : '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast)',
      boxSizing: 'border-box'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "#fff"
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const labelS = {
  display: 'block',
  fontSize: 14,
  fontWeight: 600,
  color: 'var(--text-heading)',
  marginBottom: 6
};
const helpS = err => ({
  fontSize: 13,
  marginTop: 6,
  color: err ? 'var(--status-error)' : 'var(--text-muted)'
});
function Input({
  label,
  hint,
  error,
  icon,
  id,
  style,
  disabled,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: labelS
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 48,
      padding: '0 14px',
      background: disabled ? 'var(--surface-sunken)' : '#fff',
      border: '1px solid ' + (error ? 'var(--status-error)' : f ? 'var(--gl-forest-900)' : 'var(--border-strong)'),
      borderRadius: 'var(--radius-md)',
      boxShadow: f ? 'var(--focus-ring)' : 'none',
      transition: 'box-shadow var(--dur-fast), border-color var(--dur-fast)',
      color: 'var(--text-muted)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  }), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false)
  }, rest, {
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }))), (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: helpS(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  value,
  style
}) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    value: value,
    checked: on,
    disabled: disabled,
    onChange: e => {
      setC(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      borderRadius: '50%',
      border: '2px solid ' + (on ? 'var(--gl-forest-900)' : 'var(--border-strong)'),
      background: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast)',
      boxSizing: 'border-box'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--gl-green-500)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const labelS = {
  display: 'block',
  fontSize: 14,
  fontWeight: 600,
  color: 'var(--text-heading)',
  marginBottom: 6
};
const helpS = err => ({
  fontSize: 13,
  marginTop: 6,
  color: err ? 'var(--status-error)' : 'var(--text-muted)'
});
function Select({
  label,
  hint,
  error,
  options = [],
  id,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: labelS
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    onFocus: () => setF(true),
    onBlur: () => setF(false)
  }, rest, {
    style: {
      appearance: 'none',
      width: '100%',
      height: 48,
      padding: '0 40px 0 14px',
      font: 'inherit',
      fontSize: 16,
      color: 'var(--text-body)',
      background: '#fff',
      border: '1px solid ' + (error ? 'var(--status-error)' : f ? 'var(--gl-forest-900)' : 'var(--border-strong)'),
      borderRadius: 'var(--radius-md)',
      boxShadow: f ? 'var(--focus-ring)' : 'none',
      outline: 'none',
      cursor: 'pointer'
    }
  }), options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    color: "var(--gl-forest-900)",
    style: {
      position: 'absolute',
      right: 14,
      top: 15,
      pointerEvents: 'none'
    }
  })), (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: helpS(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  style
}) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    onClick: () => {
      if (disabled) return;
      setC(!on);
      onChange && onChange(!on);
    },
    style: {
      width: 44,
      height: 26,
      borderRadius: 13,
      background: on ? 'var(--gl-green-500)' : 'var(--gl-stone-300)',
      position: 'relative',
      transition: 'background var(--dur-base)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 21 : 3,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-standard)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Accordion.jsx
try { (() => {
function Row({
  item,
  open,
  onToggle,
  dark,
  size
}) {
  const [h, setH] = React.useState(false);
  const circle = open || h;
  const ink = dark ? '#fff' : 'var(--gl-forest-900)';
  const cBg = dark ? '#fff' : 'var(--gl-green-500)';
  const cFg = dark ? 'var(--gl-forest-900)' : '#fff';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid ' + (dark ? 'rgba(255,255,255,.22)' : 'var(--border-divider)')
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    "aria-expanded": open,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: size === 'lg' ? '13px 0' : '14px 0',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      font: 'inherit',
      textAlign: 'left',
      color: ink
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size === 'lg' ? 26 : 18,
      fontWeight: 700,
      lineHeight: 1.25
    }
  }, item.title), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      flex: 'none',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: circle ? cBg : 'transparent',
      color: circle ? cFg : ink,
      transition: 'background var(--dur-base), color var(--dur-base)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? 'x' : 'plus',
    size: 20
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 56px 22px 0',
      fontSize: 16,
      lineHeight: 1.6,
      color: dark ? '#fff' : 'var(--text-heading)'
    }
  }, item.content));
}
function Accordion({
  items = [],
  dark,
  size = 'md',
  defaultOpen = -1,
  multiple,
  style
}) {
  const [open, setOpen] = React.useState(defaultOpen >= 0 ? [defaultOpen] : []);
  const toggle = i => setOpen(o => o.includes(i) ? o.filter(x => x !== i) : multiple ? [...o, i] : [i]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + (dark ? 'rgba(255,255,255,.22)' : 'var(--border-divider)'),
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    item: it,
    dark: dark,
    size: size,
    open: open.includes(i),
    onToggle: () => toggle(i)
  })));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavMenu.jsx
try { (() => {
function NavMenu({
  items = [],
  onSelect,
  align = 'center',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "menu",
    style: {
      position: 'relative',
      minWidth: 240,
      background: '#fff',
      borderRadius: 12,
      boxShadow: '0 10px 30px rgba(0,0,0,.14)',
      padding: '6px 0',
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -8,
      left: '50%',
      marginLeft: -9,
      borderLeft: '9px solid transparent',
      borderRight: '9px solid transparent',
      borderBottom: '9px solid #fff'
    }
  }), items.map((it, i) => /*#__PURE__*/React.createElement(MenuItem, {
    key: i,
    align: align,
    label: it.label ?? it,
    last: i === items.length - 1,
    onClick: () => onSelect && onSelect(it)
  })));
}
function MenuItem({
  label,
  last,
  onClick,
  align
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    role: "menuitem",
    onClick: e => {
      e.stopPropagation();
      onClick();
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      padding: align === 'left' ? '16px 18px' : '11px 24px',
      textAlign: align,
      fontSize: 14,
      color: h ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)',
      fontWeight: h ? 600 : 400,
      transition: 'color var(--dur-fast)',
      borderBottom: last ? 'none' : '1px solid var(--gl-stone-100)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      margin: '0 8px'
    }
  }, label);
}
Object.assign(__ds_scope, { NavMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavMenu.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline',
  style
}) {
  const [v, setV] = React.useState(defaultValue ?? (items[0] && (items[0].value ?? items[0])));
  const cur = value ?? v;
  const pick = k => {
    setV(k);
    onChange && onChange(k);
  };
  const pill = variant === 'pill';
  if (variant === 'segment') return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 2,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, items.map(it => {
    const k = it.value ?? it;
    const l = it.label ?? it;
    const on = k === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(k),
      style: {
        position: 'relative',
        minWidth: 110,
        height: 44,
        padding: '0 18px',
        border: 'none',
        background: on ? 'var(--gl-green-500)' : 'var(--gl-mist-100)',
        color: on ? '#fff' : 'var(--text-heading)',
        font: 'inherit',
        cursor: 'pointer',
        lineHeight: 1.1
      }
    }, it.eyebrow && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10
      }
    }, it.eyebrow), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700
      }
    }, l), on && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: '50%',
        bottom: -7,
        marginLeft: -7,
        borderLeft: '7px solid transparent',
        borderRight: '7px solid transparent',
        borderTop: '7px solid var(--gl-green-500)'
      }
    }));
  }));
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: pill ? 4 : 28,
      borderBottom: pill ? 'none' : '1px solid var(--border-default)',
      background: pill ? 'var(--surface-sunken)' : 'transparent',
      borderRadius: pill ? 'var(--radius-pill)' : 0,
      padding: pill ? 4 : 0,
      fontFamily: 'var(--font-body)',
      width: pill ? 'fit-content' : undefined,
      ...style
    }
  }, items.map(it => {
    const k = it.value ?? it;
    const l = it.label ?? it;
    const on = k === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(k),
      style: pill ? {
        height: 38,
        padding: '0 18px',
        borderRadius: 'var(--radius-pill)',
        border: 'none',
        background: on ? 'var(--gl-forest-900)' : 'transparent',
        color: on ? '#fff' : 'var(--text-heading)',
        font: 'inherit',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all var(--dur-base)'
      } : {
        height: 48,
        padding: 0,
        border: 'none',
        background: 'none',
        borderBottom: '3px solid ' + (on ? 'var(--gl-green-500)' : 'transparent'),
        marginBottom: -1,
        color: on ? 'var(--text-heading)' : 'var(--text-muted)',
        font: 'inherit',
        fontSize: 16,
        fontWeight: on ? 700 : 500,
        cursor: 'pointer'
      }
    }, l);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/property/DevelopmentCard.jsx
try { (() => {
function DevelopmentCard({
  name,
  location,
  price,
  bedrooms,
  image,
  badge,
  saved,
  onSave,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: '#fff',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-md)',
      transform: h ? 'translateY(-2px)' : 'none',
      transition: 'all var(--dur-slow) var(--ease-standard)',
      cursor: onClick ? 'pointer' : undefined,
      fontFamily: 'var(--font-body)',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '3 / 2',
      background: 'var(--gl-stone-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-subtle)',
      fontSize: 13
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "image",
    size: 18
  }), "Development photo"), badge && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "brand",
    style: {
      position: 'absolute',
      top: 12,
      left: 12
    }
  }, badge), onSave && /*#__PURE__*/React.createElement("button", {
    "aria-label": "Save",
    onClick: e => {
      e.stopPropagation();
      onSave();
    },
    style: {
      position: 'absolute',
      top: 10,
      right: 10,
      width: 38,
      height: 38,
      borderRadius: '50%',
      border: 'none',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: saved ? 'var(--gl-green-700)' : 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "heart",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: 'var(--text-heading)',
      lineHeight: 1.25
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "map-pin",
    size: 15
  }), location), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: 'auto',
      paddingTop: 14,
      borderTop: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "Prices from"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: 'var(--text-heading)'
    }
  }, price)), bedrooms && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-heading)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "bed-double",
    size: 18
  }), bedrooms))));
}
Object.assign(__ds_scope, { DevelopmentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/property/DevelopmentCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultApp.jsx
try { (() => {
const {
  Toast: AT
} = window.GleesonHomesDesignSystem_ad0648;
const CONSULT_PAGES = {
  home: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultHero, null), /*#__PURE__*/React.createElement(ConsultWelcome, null), /*#__PURE__*/React.createElement(ConsultAbout, null), /*#__PURE__*/React.createElement(ConsultAboutGleeson, null)),
  site: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultPageHeader, {
    title: "The site",
    lede: "Where the site is, what's around it and the planning background to our proposals."
  }), /*#__PURE__*/React.createElement(ConsultSite, null), /*#__PURE__*/React.createElement(ConsultAround, null), /*#__PURE__*/React.createElement(ConsultPlanning, null), /*#__PURE__*/React.createElement(ConsultSiteCta, null)),
  proposals: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultPageHeader, {
    title: "Our proposals",
    lede: "We want to create a high-quality, energy-efficient neighbourhood that meets local housing needs and sits naturally within the landscape and the village of Sutterton. Nothing has been decided yet, and your feedback will help shape the final plans."
  }), /*#__PURE__*/React.createElement(ConsultMasterplanMap, null), /*#__PURE__*/React.createElement(ConsultInclude, null), /*#__PURE__*/React.createElement(ConsultThemes, null)),
  contact: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultPageHeader, {
    title: "Contact",
    lede: "Questions about the proposals or the consultation? Get in touch with our team."
  }), /*#__PURE__*/React.createElement(ConsultContact, null)),
  say: p => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultPageHeader, {
    title: "Have your say",
    lede: "Consultation closes 10 November 2026."
  }), /*#__PURE__*/React.createElement(ConsultFeedback, {
    inPage: true
  })),
  faqs: () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ConsultPageHeader, {
    title: "Frequently asked questions"
  }), /*#__PURE__*/React.createElement(ConsultFaqs, {
    inPage: true
  }))
};
function ConsultApp() {
  const page = window.CONSULT_PAGE || 'home';
  const [toast, setToast] = React.useState(null);
  const Body = CONSULT_PAGES[page];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ConsultHeader, {
    active: page
  }), /*#__PURE__*/React.createElement("main", {
    "data-screen-label": page
  }, /*#__PURE__*/React.createElement(Body, {
    onSubmit: () => {
      setToast('Feedback submitted');
      setTimeout(() => setToast(null), 2600);
    }
  })), /*#__PURE__*/React.createElement(ConsultFooter, {
    hideContact: page === 'contact'
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 2000
    }
  }, /*#__PURE__*/React.createElement(AT, {
    title: toast,
    onClose: () => setToast(null)
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(ConsultApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultFeedback.jsx
try { (() => {
const {
  Accordion: FA,
  Icon: FI
} = window.GleesonHomesDesignSystem_ad0648;
const fWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
function ConsultFeedback({
  inPage
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "say",
    style: {
      background: 'var(--gl-mist-100)',
      padding: '88px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...fWrap,
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 900 ? '1fr' : 'minmax(0,1fr) minmax(0,1.4fr)',
      gap: 64,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, !inPage && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 28,
      fontWeight: 600,
      marginBottom: 18
    }
  }, "Have your say"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-900)',
      marginBottom: 18
    }
  }, "It takes about five minutes. You can also send feedback by post or email \u2014 details below."), !inPage && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, "Consultation closes 10 November 2026.")), /*#__PURE__*/React.createElement("div", {
    "data-iframe-slot": "feedback-form",
    style: {
      background: '#fff',
      border: '1px solid var(--gl-stone-200)',
      minHeight: 480,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      padding: 40,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: 'var(--gl-forest-900)'
    }
  }, "Feedback form"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: 'var(--text-muted)'
    }
  }, "Feedback form coming soon"))));
}
function ConsultFaqs({
  inPage
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "faqs",
    style: {
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860,
      margin: '0 auto',
      padding: '0 52px'
    }
  }, !inPage && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 28,
      textAlign: 'center'
    }
  }, "Frequently asked questions"), /*#__PURE__*/React.createElement(FA, {
    size: "lg",
    items: [{
      title: 'Has planning permission been granted?',
      content: 'No. We are consulting before submitting a planning application. The council will then run its own statutory consultation.'
    }, {
      title: 'How will my feedback be used?',
      content: 'Every response is read and summarised in a Statement of Community Involvement submitted with the application.'
    }, {
      title: 'What about local schools and doctors?',
      content: 'We will agree contributions towards local infrastructure with the council through a Section 106 agreement.'
    }, {
      title: 'When would building start?',
      content: 'If permission is granted, we would expect work to start in 2028.'
    }]
  })));
}
function ConsultDocs() {
  const d = [['Exhibition boards', '4.2MB'], ['Proposed site layout', '2.8MB'], ['Feedback form (printable)', '0.3MB']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: fWrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '32px 48px',
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 1100 ? '1fr' : '1fr 2fr',
      gap: 32,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 24,
      fontWeight: 500
    }
  }, "Consultation documents"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: 14
    }
  }, "Download and read at your own pace")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: 12
    }
  }, d.map(([t, s]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(255,255,255,.08)',
      padding: '14px 16px',
      color: '#fff',
      textDecoration: 'none',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      background: 'var(--gl-mint-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement(FI, {
    name: "download",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, t, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      opacity: .7
    }
  }, "PDF \xB7 ", s))))))));
}
const F_COLS = [['The consultation', [['Home', 'index.html'], ['The site', 'the-site.html'], ['Our proposals', 'our-proposals.html'], ['FAQs', 'faqs.html']]], ['Get involved', [['Have your say', 'have-your-say.html'], ['Contact', 'contact.html']]], ['Information', [['Privacy notice', '#'], ['Accessibility', '#'], ['Cookie policy', '#'], ['gleesonhomes.co.uk', 'https://www.gleesonhomes.co.uk']]]];
function FArrow({
  hover
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: 38,
      height: 38,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2,
      background: h ? hover : 'rgba(255,255,255,.22)',
      color: '#fff',
      transition: 'background var(--dur-base)'
    }
  }, /*#__PURE__*/React.createElement(FI, {
    name: "arrow-right",
    size: 20
  }));
}
function ConsultFooter({
  hideContact
}) {
  const c = [['mail', 'sutterton@consultation.example'], ['phone', '0800 000 0000'], ['send', 'Freepost DEVCOMMS']];
  const pad = 'clamp(32px,4vw,56px) clamp(24px,2.6vw,32px)';
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      ...fWrap,
      paddingBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      minHeight: 440
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '2 1 560px',
      background: 'var(--gl-forest-900)',
      color: '#fff',
      padding: 'clamp(40px,4.5vw,64px) clamp(28px,4.5vw,64px)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
      gap: 24,
      alignContent: 'start'
    }
  }, F_COLS.map(([h, l]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      marginBottom: 18
    }
  }, h), l.map(([x, u]) => /*#__PURE__*/React.createElement("a", {
    key: x,
    href: u,
    style: {
      display: 'block',
      color: '#fff',
      textDecoration: 'none',
      fontSize: 15,
      lineHeight: '28px'
    }
  }, x))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 320px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "have-your-say.html",
    style: {
      flex: 1,
      background: 'var(--gl-mint-500)',
      padding: pad,
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 26,
      fontWeight: 600,
      color: 'var(--gl-forest-900)',
      marginBottom: 14
    }
  }, "Have your say"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-700)',
      lineHeight: 1.5
    }
  }, "Tell us what you think about the proposals. Consultation closes 10 November 2026.")), /*#__PURE__*/React.createElement(FArrow, {
    hover: "var(--gl-forest-900)"
  })), hideContact ? /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--gl-slate-600)',
      color: '#fff',
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 600,
      marginBottom: 14
    }
  }, "Need this in another format?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.5
    }
  }, "We can provide large print, translated or paper copies of all materials.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--gl-slate-600)',
      color: '#fff',
      padding: pad,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 600,
      marginBottom: 16
    }
  }, "Contact us"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, c.map(([i, v]) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement(FI, {
    name: i,
    size: 16,
    color: "var(--gl-mint-500)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      overflowWrap: 'anywhere'
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      marginTop: 16
    }
  }, "Large print, translated and paper copies available on request.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gl-forest-900)',
      paddingTop: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, "\xA9 2026 All rights Reserved. Design by ", /*#__PURE__*/React.createElement("a", {
    href: "https://www.devcomms.co.uk/",
    target: "_blank",
    rel: "noopener",
    style: {
      color: 'inherit',
      textDecoration: 'underline'
    }
  }, "DevComms"), "."), /*#__PURE__*/React.createElement("div", null, "Consultation managed on behalf of Gleeson by ", /*#__PURE__*/React.createElement("a", {
    href: "https://www.devcomms.co.uk/",
    target: "_blank",
    rel: "noopener",
    style: {
      color: 'inherit',
      textDecoration: 'underline'
    }
  }, "DevComms"), ".")));
}
Object.assign(window, {
  ConsultFeedback,
  ConsultFaqs,
  ConsultDocs,
  ConsultFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultFeedback.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultHome.jsx
try { (() => {
const {
  MediaSplit: HMS,
  Button: HB,
  Icon: HI
} = window.GleesonHomesDesignSystem_ad0648;
const hWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
const go = u => () => {
  location.href = u;
};
function ConsultWelcome() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '64px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...hWrap,
      maxWidth: 960,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(22px,2.2vw,28px)',
      fontWeight: 500,
      lineHeight: 1.4,
      color: 'var(--gl-forest-900)',
      textWrap: 'balance'
    }
  }, "Welcome, and thank you for visiting our consultation website. Please explore the site to find out more about our proposals for new homes in Sutterton and tell us what you think.")));
}
function ConsultAbout() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...hWrap,
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 960 ? '1fr' : 'minmax(0,1.5fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 18,
      fontSize: 16,
      lineHeight: 1.65,
      color: 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      margin: 0
    }
  }, "About this consultation"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "We want to hear from the Sutterton community to help us understand local priorities as we shape our plans for Land off Station Road."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "Gleeson is preparing an outline planning application for around 120 new homes, including 30% affordable housing, public open space, play areas and new walking and cycling routes linking the site to the village."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "Nothing has been decided yet. Your feedback will help shape the final proposals before we submit our application to the council."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(HB, {
    onClick: go('our-proposals.html')
  }, "View our proposals"))), /*#__PURE__*/React.createElement("aside", {
    style: {
      background: 'var(--gl-forest-900)',
      color: '#fff',
      padding: '36px 36px 40px',
      display: 'grid',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: 'var(--gl-mint-500)',
      margin: 0
    }
  }, "Have your say"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6
    }
  }, "Feedback from the local community is important at this stage. Please look through our proposals and share your views by ", /*#__PURE__*/React.createElement("strong", null, "10 November 2026"), "."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HB, {
    variant: "brand",
    onClick: go('have-your-say.html')
  }, "Have your say")))));
}
function ConsultExhibition() {
  const d = [['calendar', 'Date', 'Thursday 15 October 2026'], ['clock', 'Time', '3pm – 7pm'], ['map-pin', 'Venue', 'Sutterton Village Hall, Station Road, PE20']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '80px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: hWrap
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 14
    }
  }, "Public exhibition"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-900)',
      maxWidth: 720,
      margin: '0 0 32px',
      textWrap: 'pretty'
    }
  }, "Come along to view the proposals and speak to the project team in person. There's no need to book. Just drop in at any time."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 900 ? '1fr' : 'repeat(3,minmax(0,1fr))',
      gap: 2,
      background: 'var(--gl-mist-100)'
    }
  }, d.map(([i, l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      borderTop: '3px solid var(--gl-green-500)',
      padding: '24px 28px',
      display: 'flex',
      gap: 16,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      background: 'var(--gl-mint-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(HI, {
    name: i,
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--gl-forest-900)',
      fontSize: 14
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      color: 'var(--gl-forest-900)',
      marginTop: 2
    }
  }, v)))))));
}
const H_PLEDGE = [['1-affordable', 'Make homeownership affordable'], ['2-infrastructure', 'Invest in local infrastructure'], ['3-sustainable', 'Build sustainably and responsibly'], ['4-communicate', 'Communicate openly'], ['5-employment', 'Support local employment and skills'], ['6-community', 'Enhance the community']];
function ConsultAboutGleeson() {
  const p = {
    margin: 0
  };
  return /*#__PURE__*/React.createElement(HMS, {
    image: "../../assets/photos/family-laughing.png",
    imageAlt: "A family at home",
    title: "About Gleeson"
  }, /*#__PURE__*/React.createElement("p", {
    style: p
  }, "Gleeson builds high-quality, affordable new homes for first-time buyers and local families, helping people on modest incomes own a home of their own."), /*#__PURE__*/React.createElement("p", {
    style: p
  }, "We're proud to be rated a 5-star housebuilder for customer satisfaction by the Home Builders Federation. Our homes are energy-efficient as standard, helping homeowners save on their bills."), /*#__PURE__*/React.createElement("p", {
    style: {
      ...p,
      fontWeight: 700
    }
  }, "Our community pledge"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
      gap: '12px 20px'
    }
  }, H_PLEDGE.map(([n, t]) => /*#__PURE__*/React.createElement("li", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: '../../assets/pledges/icons/pledge-icon-' + n + '.png',
    alt: "",
    style: {
      width: 40,
      height: 40,
      flex: 'none'
    }
  }), t))), /*#__PURE__*/React.createElement("a", {
    href: "https://www.gleesonhomes.co.uk",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--text-link)',
      fontWeight: 600,
      textDecoration: 'none',
      marginTop: 4
    }
  }, "Visit gleesonhomes.co.uk", /*#__PURE__*/React.createElement(HI, {
    name: "arrow-right",
    size: 16
  })));
}
Object.assign(window, {
  ConsultWelcome,
  ConsultAbout,
  ConsultExhibition,
  ConsultAboutGleeson
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultHome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultPages.jsx
try { (() => {
const {
  Button: PB,
  Icon: PI,
  Input: PIn
} = window.GleesonHomesDesignSystem_ad0648;
const pWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
// Per project: set window.CONSULT_SITE_BOUNDARY to a GeoJSON Feature/Polygon (lng,lat order). Sample boundary below.
const SAMPLE_BOUNDARY = {
  type: 'Polygon',
  coordinates: [[[-0.1135, 52.9058], [-0.1078, 52.9064], [-0.1062, 52.9031], [-0.1094, 52.9016], [-0.1141, 52.9027], [-0.1135, 52.9058]]]
};
function ConsultSiteMap() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const map = L.map(ref.current, {
      scrollWheelZoom: false
    });
    const esri = s => 'https://server.arcgisonline.com/ArcGIS/rest/services/' + s + '/MapServer/tile/{z}/{y}/{x}';
    const tiles = window.CONSULT_MAP_TILES || {
      road: {
        url: esri('World_Street_Map'),
        attribution: 'Tiles &copy; Esri'
      },
      satellite: {
        url: esri('World_Imagery'),
        attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics'
      }
    };
    const mk = t => L.tileLayer(t.url, {
      maxZoom: 19,
      subdomains: t.subdomains || 'abc',
      attribution: t.attribution
    });
    if (tiles.url) mk(tiles).addTo(map);else {
      const road = mk(tiles.road).addTo(map);
      L.control.layers({
        'Map': road,
        'Satellite': mk(tiles.satellite)
      }, null, {
        collapsed: false,
        position: 'topright'
      }).addTo(map);
    }
    const css = getComputedStyle(document.documentElement);
    const green = css.getPropertyValue('--gl-green-500').trim() || '#00a651';
    const forest = css.getPropertyValue('--gl-forest-900').trim() || '#003b30';
    const layer = L.geoJSON(window.CONSULT_SITE_BOUNDARY || SAMPLE_BOUNDARY, {
      style: {
        color: forest,
        weight: 3,
        fillColor: green,
        fillOpacity: 0.25
      }
    }).addTo(map);
    layer.bindTooltip('Site boundary', {
      sticky: true
    });
    map.fitBounds(layer.getBounds(), {
      padding: [40, 40]
    });
    return () => map.remove();
  }, []);
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-map-slot": "site-boundary",
    role: "region",
    "aria-label": "Map showing the site boundary",
    style: {
      width: '100%',
      aspectRatio: '4/3',
      background: 'var(--gl-mist-100)',
      zIndex: 0
    }
  }), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 10
    }
  }, "The site boundary is shown in green. Drag to move, use + and \u2212 to zoom, and switch between map and satellite views at top right."));
}
function ConsultSite() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...pWrap,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500
    }
  }, "About the site"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      fontWeight: 300,
      color: 'var(--gl-forest-900)',
      textWrap: 'pretty'
    }
  }, "The site is on the north-west edge of Sutterton, on land currently used for agricultural grazing. It is bounded by Station Road to the south, existing homes to the east and open farmland to the north and west, with mature hedgerows along most boundaries.")), /*#__PURE__*/React.createElement(ConsultSiteMap, null)));
}
function ConsultContact() {
  const c = [['mail', 'Email', 'sutterton@consultation.example'], ['phone', 'Freephone', '0800 000 0000', 'Monday to Friday, 9am – 5pm'], ['send', 'Freepost', 'Freepost DEVCOMMS', 'No stamp needed']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: pWrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 1000 ? '1fr' : 'repeat(3,minmax(0,1fr))',
      gap: 2,
      background: 'var(--gl-mist-100)'
    }
  }, c.map(([i, l, v, n]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      borderTop: '3px solid var(--gl-green-500)',
      padding: '24px 28px',
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      background: 'var(--gl-mint-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      color: 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement(PI, {
    name: i,
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--gl-forest-900)'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      color: 'var(--gl-forest-900)',
      marginTop: 2
    }
  }, v), n && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, n)))))));
}
Object.assign(window, {
  SAMPLE_BOUNDARY,
  ConsultSiteMap,
  ConsultSite,
  ConsultContact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultPages.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultProposals.jsx
try { (() => {
const {
  MediaSplit: PMS,
  StatCircle: PSC,
  Button: PBt,
  Icon: PIc
} = window.GleesonHomesDesignSystem_ad0648;
const prWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
const PR_INCLUDE = [['house', 'Around 120 new homes'], ['key-round', '30% affordable housing, including shared ownership and affordable rent'], ['layout-grid', 'A mix of two, three and four-bedroom homes to suit first-time buyers and families'], ['trees', 'Public open space for new and existing residents'], ['puzzle', 'A Local Area for Play (LAP) and a Local Equipped Area for Play (LEAP)'], ['sprout', 'A Biodiversity Net Gain of at least 10%'], ['footprints', 'New walking and cycling routes linking to the village'], ['droplets', 'Sustainable Drainage Systems (SuDS) to manage surface water'], ['tree-deciduous', 'Existing trees and hedgerows retained wherever possible'], ['zap', 'Energy-efficient homes with air source heat pumps and EV charging']];
function ConsultInclude() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...prWrap,
      padding: '80px 52px 88px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 36
    }
  }, "Our proposals include"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      columnGap: 40,
      rowGap: 28
    }
  }, PR_INCLUDE.map(([i, t]) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      border: '2px solid var(--gl-forest-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(PIc, {
    name: i,
    size: 24,
    color: "var(--gl-green-500)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-900)',
      lineHeight: 1.45,
      textWrap: 'pretty'
    }
  }, t)))));
}
// Per project: window.CONSULT_MASTERPLAN = { url: 'masterplan.png', bounds: [[south, west], [north, east]] }
function ConsultMasterplanMap() {
  const ref = React.useRef(null),
    L_ = React.useRef({});
  const plan = window.CONSULT_MASTERPLAN;
  const [opacity, setOpacity] = React.useState(0.85),
    [showPlan, setShowPlan] = React.useState(true),
    [showBoundary, setShowBoundary] = React.useState(true);
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const map = L.map(ref.current, {
      scrollWheelZoom: false
    });
    const esri = s => 'https://server.arcgisonline.com/ArcGIS/rest/services/' + s + '/MapServer/tile/{z}/{y}/{x}';
    const tiles = window.CONSULT_MAP_TILES || {
      road: {
        url: esri('World_Street_Map'),
        attribution: 'Tiles &copy; Esri'
      },
      satellite: {
        url: esri('World_Imagery'),
        attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics'
      }
    };
    const mk = t => L.tileLayer(t.url, {
      maxZoom: 19,
      subdomains: t.subdomains || 'abc',
      attribution: t.attribution
    });
    if (tiles.url) mk(tiles).addTo(map);else {
      const road = mk(tiles.road).addTo(map);
      L.control.layers({
        'Map': road,
        'Satellite': mk(tiles.satellite)
      }, null, {
        collapsed: false,
        position: 'topright'
      }).addTo(map);
    }
    const css = getComputedStyle(document.documentElement);
    const boundary = L.geoJSON(window.CONSULT_SITE_BOUNDARY || window.SAMPLE_BOUNDARY, {
      style: {
        color: css.getPropertyValue('--gl-red-600').trim() || '#c0392b',
        weight: 3,
        dashArray: '8 6',
        fillOpacity: 0
      }
    }).addTo(map);
    const overlay = plan ? L.imageOverlay(plan.url, plan.bounds, {
      opacity: 0.85
    }).addTo(map) : null;
    map.fitBounds(boundary.getBounds(), {
      padding: [48, 48]
    });
    L_.current = {
      map,
      boundary,
      overlay
    };
    return () => map.remove();
  }, []);
  React.useEffect(() => {
    const {
      overlay
    } = L_.current;
    if (overlay) overlay.setOpacity(opacity);
  }, [opacity]);
  React.useEffect(() => {
    const {
      map,
      overlay
    } = L_.current;
    if (map && overlay) showPlan ? overlay.addTo(map) : overlay.remove();
  }, [showPlan]);
  React.useEffect(() => {
    const {
      map,
      boundary
    } = L_.current;
    if (map && boundary) showBoundary ? boundary.addTo(map) : boundary.remove();
  }, [showBoundary]);
  const ctl = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    color: '#fff',
    whiteSpace: 'nowrap',
    cursor: 'pointer'
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...prWrap,
      paddingTop: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '18px 28px',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--gl-mint-500)'
    }
  }, "Interactive plan"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: '#fff'
    }
  }, "Emerging masterplan")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      ...ctl,
      opacity: plan ? 1 : .5
    }
  }, "Plan opacity", /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0",
    max: "1",
    step: "0.05",
    value: opacity,
    disabled: !plan,
    onChange: e => setOpacity(+e.target.value),
    style: {
      width: 110,
      accentColor: 'var(--gl-mint-500)'
    }
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      ...ctl,
      opacity: plan ? 1 : .5
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: showPlan,
    disabled: !plan,
    onChange: e => setShowPlan(e.target.checked),
    style: {
      width: 18,
      height: 18,
      accentColor: 'var(--gl-mint-500)'
    }
  }), "Show plan"), /*#__PURE__*/React.createElement("label", {
    style: ctl
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: showBoundary,
    onChange: e => setShowBoundary(e.target.checked),
    style: {
      width: 18,
      height: 18,
      accentColor: 'var(--gl-mint-500)'
    }
  }), "Show boundary"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-map-slot": "masterplan",
    role: "region",
    "aria-label": "Interactive masterplan",
    style: {
      width: '100%',
      height: 'clamp(360px, 52vw, 600px)',
      background: 'var(--gl-mist-100)',
      zIndex: 0
    }
  }), !plan && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      bottom: 28,
      zIndex: 500,
      background: '#fff',
      padding: '10px 14px',
      fontSize: 13,
      color: 'var(--gl-forest-900)',
      boxShadow: 'var(--shadow-md)'
    }
  }, "Masterplan overlay added per project")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 10
    }
  }, "Indicative masterplan, subject to change following consultation."));
}
const P = t => /*#__PURE__*/React.createElement("p", {
  style: {
    margin: 0
  }
}, t);
function ConsultThemes() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PMS, {
    image: "../../assets/photos/drone-development.webp",
    imageAlt: "Aerial view of a Gleeson development",
    title: "Meeting local housing needs",
    accentTitle: true
  }, P('The new homes will range from two-bedroom homes for first-time buyers to four-bedroom homes for growing families, reflecting the needs identified by the council.'), P('Affordable homes will be delivered through shared ownership and affordable rent, helping local people find a home they can afford and stay in the area.')), /*#__PURE__*/React.createElement(PMS, {
    image: "../../assets/photos/development-street.png",
    imageSide: "right",
    tone: "mist",
    title: "Transport and access"
  }, P('Vehicle access is proposed from a single new junction on Station Road, with detailed designs to be agreed with the County Council as the Local Highway Authority.'), P('New pedestrian and cycle routes will link the site to bus stops, the primary school and village shops, and existing public rights of way will be retained and integrated into the layout.')), /*#__PURE__*/React.createElement(PMS, {
    image: "../../assets/photos/ecologist-meadow.webp",
    title: "Landscape, trees and biodiversity"
  }, P('The masterplan follows a landscape-led approach. Existing trees and hedgerows will be retained and strengthened wherever possible, with new green corridors running through the site.'), P('New planting and habitat creation will deliver a Biodiversity Net Gain of at least 10%, and Sustainable Drainage Systems (SuDS) will manage surface water while creating space for wildlife.')), /*#__PURE__*/React.createElement(PMS, {
    image: "../../assets/photos/kitchen-interior.png",
    imageSide: "right",
    tone: "mist",
    title: "Sustainability and energy efficiency"
  }, P('Every home will be built to the latest energy standards, helping new residents keep their bills down and reduce their carbon footprint.'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))',
      gap: 28,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(PSC, {
    image: "../../assets/icons/energy-savings.png",
    value: "\xA3618",
    label: "Average yearly energy saving vs. a home rated EPC F or G."
  }), /*#__PURE__*/React.createElement(PSC, {
    image: "../../assets/icons/energy-epc.png",
    value: "96%",
    label: "Of Gleeson homes hold an EPC rating of B or above."
  }), /*#__PURE__*/React.createElement(PSC, {
    image: "../../assets/icons/energy-carbon.png",
    value: "74%",
    label: "Less carbon than a comparable older property."
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "Source: Home Builders Federation, \"Watt a Save\" report 2026.")), /*#__PURE__*/React.createElement(PMS, {
    image: "../../assets/photos/site-manager.webp",
    imageAlt: "A Gleeson site manager",
    title: "Infrastructure and community benefits"
  }, P('If requested by the council and other statutory consultees, Gleeson will make financial contributions towards local services such as education, healthcare and highways, secured through a legally binding Section 106 agreement.'), P('New residents will also support nearby shops and services, and the development will create local jobs during construction.')));
}
function ConsultSayCta() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '80px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...prWrap,
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 680
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 30,
      fontWeight: 600,
      marginBottom: 14
    }
  }, "Have your say"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: '#fff',
      fontSize: 17,
      fontWeight: 300,
      margin: 0,
      textWrap: 'pretty'
    }
  }, "Your feedback at this stage helps us understand local priorities before we submit our planning application. Please share your views by 10 November 2026.")), /*#__PURE__*/React.createElement(PBt, {
    variant: "brand",
    onClick: () => {
      location.href = 'have-your-say.html';
    }
  }, "Have your say")));
}
Object.assign(window, {
  ConsultInclude,
  ConsultMasterplanMap,
  ConsultThemes,
  ConsultSayCta
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultProposals.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultSections.jsx
try { (() => {
const {
  Button: KB,
  Icon: KI,
  Accordion: KA,
  Input: KIn,
  Radio: KR,
  Checkbox: KC,
  Badge: KBd
} = window.GleesonHomesDesignSystem_ad0648;
const KP = '../../assets/';
const kWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
const kNav = [['home', 'Home'], ['site', 'The site'], ['proposals', 'Our proposals'], ['faqs', 'FAQs'], ['contact', 'Contact'], ['say', 'Have your say']];
const kHref = {
  home: 'index.html',
  site: 'the-site.html',
  proposals: 'our-proposals.html',
  faqs: 'faqs.html',
  contact: 'contact.html',
  say: 'have-your-say.html'
};
function ConsultHeader({
  active
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: 'var(--gl-forest-900)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kWrap,
      height: 62,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: kHref.home,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: KP + 'logo-white.svg',
    alt: "Gleeson",
    style: {
      height: 22
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 22,
      background: 'rgba(255,255,255,.3)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 14,
      fontWeight: 600,
      whiteSpace: 'nowrap'
    }
  }, "Public consultation")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'clamp(10px, 1.6vw, 22px)',
      alignItems: 'center'
    }
  }, kNav.map(([k, l]) => k === 'say' ? /*#__PURE__*/React.createElement(KB, {
    key: k,
    size: "sm",
    variant: "brand",
    onClick: () => {
      location.href = kHref.say;
    }
  }, l) : /*#__PURE__*/React.createElement("a", {
    key: k,
    href: kHref[k],
    "aria-current": active === k ? 'page' : undefined,
    style: {
      color: active === k ? 'var(--gl-mint-500)' : '#fff',
      textDecoration: 'none',
      fontSize: 'clamp(12px, 1.1vw, 14px)',
      fontWeight: active === k ? 700 : 500,
      whiteSpace: 'nowrap',
      padding: '20px 0',
      borderBottom: '3px solid ' + (active === k ? 'var(--gl-mint-500)' : 'transparent')
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-mint-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kWrap,
      height: 28,
      display: 'flex',
      alignItems: 'center',
      fontSize: 12,
      color: 'var(--gl-forest-900)',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(KI, {
    name: "map-pin",
    size: 13
  }), "Land off Station Road, Sutterton, PE20")));
}
function ConsultPageHeader({
  title,
  lede
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '64px 0 72px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: kWrap
  }, /*#__PURE__*/React.createElement("a", {
    href: kHref.home,
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 13,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Consultation home"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: '#fff',
      fontSize: 'max(30px, 3vw)',
      fontWeight: 700,
      lineHeight: 1.1,
      marginTop: 14
    }
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    style: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 300,
      marginTop: 14,
      maxWidth: 720,
      textWrap: 'pretty'
    }
  }, lede)));
}
function ConsultExplore() {
  const p = [['about', 'About the proposals', 'Homes, open space, access and documents'], ['pledge', 'Our pledge', 'Six commitments to every community'], ['timeline', 'Timeline', 'Where we are in the process'], ['events', 'Events', 'Exhibitions and online sessions'], ['faqs', 'FAQs', 'Answers to common questions'], ['say', 'Have your say', 'Five-minute feedback form']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...kWrap,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      gap: 2,
      background: 'var(--gl-mist-100)'
    }
  }, p.map(([k, t, b]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    href: kHref[k],
    style: {
      background: k === 'say' ? 'var(--gl-mint-500)' : '#fff',
      padding: '28px 24px',
      borderTop: '3px solid var(--gl-green-500)',
      textDecoration: 'none',
      color: 'var(--gl-forest-900)',
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 6
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14
    }
  }, b)), /*#__PURE__*/React.createElement(KI, {
    name: "arrow-right",
    size: 20
  })))));
}
function ConsultHero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      height: 520,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: KP + 'photos/football-team.png',
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: '30%',
      background: 'rgba(0,59,48,.75)',
      padding: '36px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: kWrap
  }, /*#__PURE__*/React.createElement(KBd, {
    tone: "brand",
    style: {
      marginBottom: 16
    }
  }, "Consultation open until 10 November 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: '#fff',
      fontSize: 'max(32px, 3.4vw)',
      fontWeight: 700,
      lineHeight: 1.1
    }
  }, "Land off Station Road, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gl-mint-500)'
    }
  }, "Sutterton")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: '#fff',
      fontSize: 18,
      marginTop: 12,
      maxWidth: 640
    }
  }, "New homes for local people, shaped by the community."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(KB, {
    variant: "brand",
    onClick: () => {
      location.href = kHref.say;
    }
  }, "Have your say"), /*#__PURE__*/React.createElement(KB, {
    variant: "onDark",
    onClick: () => {
      location.href = kHref.proposals;
    }
  }, "View the proposals")))));
}
function ConsultIntro() {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      padding: '96px 0 64px',
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto',
      display: 'grid',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 32,
      fontWeight: 400
    }
  }, "Welcome"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 19,
      fontWeight: 300,
      color: 'var(--gl-forest-900)'
    }
  }, "Gleeson is consulting on plans for new homes on land off Station Road. Nothing has been decided yet \u2014 your feedback will help shape the layout, open spaces and community benefits before we submit our application to the local council."));
}
function ConsultFacts({
  top
}) {
  const f = [['Homes', 'Around 120 two, three and four-bedroom homes'], ['Affordable housing', 'A mix of shared ownership and affordable rent'], ['Open space', 'Public green space, play area and new footpaths'], ['Access', 'A new vehicle entrance from Station Road']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...kWrap,
      paddingTop: top || 0,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 1000 ? 'repeat(2,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))',
      gap: 2,
      background: 'var(--gl-mist-100)'
    }
  }, f.map(([t, b]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      padding: '28px 24px',
      borderTop: '3px solid var(--gl-green-500)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--gl-forest-900)',
      marginBottom: 8
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--gl-forest-900)'
    }
  }, b)))));
}
const K_PLEDGE = [['1-affordable', 'Make homeownership affordable'], ['2-infrastructure', 'Invest in local infrastructure'], ['3-sustainable', 'Build sustainably and responsibly'], ['4-communicate', 'Communicate openly'], ['5-employment', 'Support local employment and skills'], ['6-community', 'Enhance the community']];
function ConsultPledge({
  inPage
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "pledge",
    style: {
      background: 'var(--gl-mist-100)',
      padding: '72px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kWrap,
      textAlign: 'center'
    }
  }, !inPage && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      marginBottom: 12
    }
  }, "Our community pledge"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--gl-forest-900)',
      maxWidth: 640,
      margin: '0 auto 40px'
    }
  }, inPage ? 'Tell us which matter most to you when you have your say.' : 'Six commitments we make to every community we build in. Tell us which matter most to you here.'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 1000 ? 'repeat(3,minmax(0,1fr))' : 'repeat(6,minmax(0,1fr))',
      gap: 12
    }
  }, K_PLEDGE.map(([n, t]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      background: '#fff',
      border: '1px solid var(--gl-stone-200)',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: KP + 'pledges/icons/pledge-icon-' + n + '.png',
    alt: "",
    style: {
      width: 88,
      height: 88
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--gl-forest-900)',
      lineHeight: 1.3
    }
  }, t))))));
}
function ConsultTimeline({
  inPage
}) {
  const s = [['Spring 2026', 'Early engagement', 'Meetings with the parish council and local groups.', 'done'], ['Autumn 2026', 'Public consultation', 'Exhibitions, online feedback and drop-in sessions.', 'now'], ['Winter 2026', 'Review feedback', 'We consider every comment and refine the plans.'], ['Early 2027', 'Planning application', 'Submitted to the council, who run their own consultation.']];
  return /*#__PURE__*/React.createElement("section", {
    id: "timeline",
    style: {
      background: inPage ? '#fff' : 'var(--gl-forest-900)',
      padding: '88px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: kWrap
  }, !inPage && /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 48
    }
  }, "Where we are in the process"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24
    }
  }, s.map(([d, t, b, st]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      borderTop: '3px solid ' + (st === 'now' ? 'var(--gl-green-500)' : st === 'done' ? 'var(--gl-mint-500)' : inPage ? 'var(--gl-stone-200)' : 'rgba(255,255,255,.25)'),
      paddingTop: 20,
      color: inPage ? 'var(--gl-forest-900)' : '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: inPage ? 'var(--gl-green-600, var(--gl-forest-900))' : 'var(--gl-mint-500)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, d, st === 'now' && /*#__PURE__*/React.createElement(KBd, {
    tone: "brand"
  }, "We are here")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      margin: '10px 0 8px'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.55
    }
  }, b))))));
}
function ConsultEvents() {
  const e = [['Thu 15 Oct', '3pm – 7pm', 'Sutterton Village Hall', 'Drop-in exhibition'], ['Sat 17 Oct', '10am – 1pm', 'Sutterton Village Hall', 'Drop-in exhibition'], ['Wed 21 Oct', '6pm – 7pm', 'Online', 'Live webinar and Q&A']];
  return /*#__PURE__*/React.createElement("section", {
    id: "events",
    style: {
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kWrap,
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 18
    }
  }, "Come and talk to us"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-900)',
      marginBottom: 28
    }
  }, "Our team will be on hand to walk you through the plans and answer your questions. No need to book \u2014 just drop in."), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-divider)'
    }
  }, e.map(([d, t, p, k]) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 16,
      alignItems: 'center',
      padding: '16px 0',
      borderBottom: '1px solid var(--border-divider)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 64,
      background: 'var(--gl-forest-900)',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      fontWeight: 700,
      fontSize: 13,
      lineHeight: 1.2,
      textAlign: 'center'
    }
  }, d.split(' ').slice(0, 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20
    }
  }, d.split(' ')[1]), d.split(' ')[2]), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--gl-forest-900)'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      display: 'flex',
      flexWrap: 'wrap',
      columnGap: 14,
      rowGap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(KI, {
    name: "clock",
    size: 14
  }), t), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(KI, {
    name: p === 'Online' ? 'monitor' : 'map-pin',
    size: 14
  }), p))), /*#__PURE__*/React.createElement(KB, {
    size: "sm",
    variant: "secondary"
  }, "Add to calendar"))))), /*#__PURE__*/React.createElement("img", {
    src: KP + 'photos/site-manager.webp',
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '1',
      objectFit: 'cover'
    }
  })));
}
Object.assign(window, {
  kHref,
  ConsultPageHeader,
  ConsultExplore,
  ConsultHeader,
  ConsultHero,
  ConsultIntro,
  ConsultFacts,
  ConsultPledge,
  ConsultTimeline,
  ConsultEvents
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultSections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/consultation/ConsultSitePage.jsx
try { (() => {
const {
  MediaSplit: SMS,
  Button: SB,
  Icon: SI
} = window.GleesonHomesDesignSystem_ad0648;
const sWrap = {
  maxWidth: 1240,
  margin: '0 auto',
  padding: '0 52px'
};
const sP = t => /*#__PURE__*/React.createElement("p", {
  style: {
    margin: 0
  }
}, t);
const S_AROUND = [['school', 'Local services', 'The primary school, GP surgery, village shop and village hall are all close by.'], ['house', 'Existing homes', 'Existing homes on Station Road and Rectory Lane form the eastern edge of the site.'], ['car', 'Road network', 'The A16 and A17 lie a short distance away, connecting Sutterton to Boston, Spalding and beyond.'], ['bus', 'Public transport', 'Bus stops on Station Road give regular services to Boston and Spalding.']];
function ConsultAround() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: sWrap
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      marginBottom: 14
    }
  }, "A sustainable location"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'var(--gl-forest-900)',
      maxWidth: 760,
      margin: '0 0 32px',
      textWrap: 'pretty'
    }
  }, "The site is within easy reach of local services, public transport and the road network, making it a logical place for new homes that support village shops and services."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 760 ? '1fr' : window.innerWidth < 1100 ? 'repeat(2,minmax(0,1fr))' : 'repeat(3,minmax(0,1fr))',
      gap: 2,
      background: 'var(--gl-mist-100)'
    }
  }, S_AROUND.map(([i, t, b]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: '#fff',
      borderTop: '3px solid var(--gl-green-500)',
      padding: '28px 28px 32px',
      display: 'grid',
      gap: 12,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: '50%',
      border: '2px solid var(--gl-forest-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(SI, {
    name: i,
    size: 22,
    color: "var(--gl-green-500)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--gl-forest-900)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.55,
      color: 'var(--gl-forest-900)'
    }
  }, b))))));
}
function ConsultPlanning() {
  const fig = [['[XXX] homes per year', 'Council housing requirement under the national method', 'Introduced December 2024'], ['[X.X] years', 'Current housing land supply', 'Five years required']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '88px 0',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...sWrap,
      display: 'grid',
      gridTemplateColumns: window.innerWidth < 1000 ? '1fr' : 'minmax(0,1.6fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 18,
      fontSize: 16,
      lineHeight: 1.65
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 28,
      fontWeight: 500,
      color: 'var(--gl-mint-500)',
      margin: 0
    }
  }, "Planning context"), sP('All councils in England are expected to allocate enough land to meet the housing needs of their residents. In December 2024, the Government introduced a new method for calculating how many homes each council needs to plan for.'), sP('[Council name] cannot currently demonstrate a five-year supply of housing land, which is why we are bringing forward proposals for high-quality new homes in Sutterton.'), sP('The site is [allocated / proposed for allocation] in the [Local Plan name] under [Policy ref]. Sutterton is identified as a [settlement tier] in the settlement hierarchy, making it a suitable location for growth.'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 12,
      marginTop: 8
    }
  }, fig.map(([v, l, n]) => /*#__PURE__*/React.createElement("div", {
    key: v,
    style: {
      background: 'rgba(255,255,255,.08)',
      padding: '22px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      marginTop: 6
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--gl-mint-500)',
      marginTop: 2
    }
  }, n))))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      background: 'rgba(255,255,255,.08)',
      padding: '28px 28px 30px',
      color: '#fff',
      textDecoration: 'none',
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      background: 'var(--gl-mint-500)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement(SI, {
    name: "file-text",
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 700
    }
  }, "[Local Plan name]"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14
    }
  }, "[Stage, e.g. Regulation 19 Proposed Submission]"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--gl-mint-500)',
      marginTop: 4
    }
  }, "View on the council's website", /*#__PURE__*/React.createElement(SI, {
    name: "external-link",
    size: 14
  })))));
}
function ConsultSiteCta() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 0 88px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...sWrap,
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      fontWeight: 600,
      color: 'var(--gl-forest-900)'
    }
  }, "Want to see what we're proposing?"), /*#__PURE__*/React.createElement(SB, {
    onClick: () => {
      location.href = 'our-proposals.html';
    }
  }, "View our proposals")));
}
Object.assign(window, {
  ConsultAround,
  ConsultPlanning,
  ConsultSiteCta
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/consultation/ConsultSitePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CommunityPage.jsx
try { (() => {
const {
  Button: CB,
  Accordion: CA,
  Icon: CI
} = window.GleesonHomesDesignSystem_ad0648;
const PLEDGES = ['1-affordable', '2-infrastructure', '3-sustainable', '4-communicate', '5-employment', '6-community'];
function Split({
  img,
  reverse,
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexDirection: reverse ? 'row-reverse' : 'row',
      minHeight: 480
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '72px 72px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 18
    }
  }, children), /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    style: {
      flex: 1,
      width: '50%',
      objectFit: 'cover'
    }
  }));
}
const h3c = {
  fontSize: 22,
  fontWeight: 600
};
const pc = {
  fontSize: 14,
  color: 'var(--gl-forest-900)'
};
function CommunityPage() {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-mint-500)',
      padding: '6px 52px',
      fontSize: 12,
      color: 'var(--gl-forest-900)'
    }
  }, "Home > Community engagement"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/development-street.png",
    alt: "",
    style: {
      width: '100%',
      height: 400,
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 0',
      textAlign: 'center',
      maxWidth: 560,
      margin: '0 auto',
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 400
    }
  }, "Our commitment to your community"), ['We don\'t just build homes, we build communities.', 'We\'re proud to support local people, invest in local areas, and create places where everyone feels they belong.'].map(t => /*#__PURE__*/React.createElement("p", {
    key: t,
    style: {
      fontSize: 17,
      fontWeight: 300,
      color: 'var(--gl-forest-900)'
    }
  }, t))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '64px 52px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      ...h3c,
      fontSize: 20,
      marginBottom: 16
    }
  }, "Community pledge"), /*#__PURE__*/React.createElement("p", {
    style: {
      ...pc,
      maxWidth: 600,
      margin: '0 auto 40px'
    }
  }, "Alongside building sustainable developments where communities can thrive, we are committed to supporting the surrounding areas near our new build developments through our six-point community pledge."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6,1fr)',
      gap: 12,
      textAlign: 'left'
    }
  }, PLEDGES.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      background: '#fff',
      border: '1px solid var(--gl-stone-200)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: '../../assets/pledges/pledge-' + p + '.webp',
    alt: "",
    style: {
      width: '100%',
      display: 'block'
    }
  }))))), /*#__PURE__*/React.createElement(Split, {
    img: "../../assets/photos/family-kitchen.png"
  }, /*#__PURE__*/React.createElement("h3", {
    style: h3c
  }, "Make homeownership affordable"), /*#__PURE__*/React.createElement("p", {
    style: pc
  }, "We are committed to making homeownership affordable and accessible to everyone, and we're proud to say that a proportion of homes on our new build developments are affordable to a couple both earning the National Living Wage*."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CB, {
    size: "sm"
  }, "Read our customers' stories here")), /*#__PURE__*/React.createElement(CA, {
    items: [{
      title: 'References',
      content: '*MJ Gleeson Annual Report for the year ended June 2024'
    }]
  })), /*#__PURE__*/React.createElement(Split, {
    reverse: true,
    img: "../../assets/photos/ecologist-meadow.webp"
  }, /*#__PURE__*/React.createElement("h3", {
    style: h3c
  }, "Investment in local infrastructure"), /*#__PURE__*/React.createElement("p", {
    style: pc
  }, "Our collaboration with local authorities enables us to deliver significant infrastructure improvements through Section 106 agreements."), /*#__PURE__*/React.createElement("h3", {
    style: h3c
  }, "Building sustainably and responsibly"), /*#__PURE__*/React.createElement("p", {
    style: pc
  }, "We recognise the importance of maintaining green, outdoor spaces for you and your families to enjoy, ensuring our developments positively impact the environment.")), /*#__PURE__*/React.createElement(Split, {
    img: "../../assets/photos/site-manager.webp"
  }, /*#__PURE__*/React.createElement("h3", {
    style: h3c
  }, "Supporting local employment and skills"), /*#__PURE__*/React.createElement("p", {
    style: pc
  }, "We also offer both site and office-based apprenticeships in construction, with further training opportunities available."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CB, {
    size: "sm"
  }, "Careers at Gleeson"))));
}
window.CommunityPage = CommunityPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CommunityPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/DevelopmentPage.jsx
try { (() => {
const {
  Button: DB,
  Icon: DI
} = window.GleesonHomesDesignSystem_ad0648;
const P = '../../assets/photos/';
const PLOTS = [['51', 'Mayfield', 'plot-mayfield', '3 Bed Semi-Detached House', 'Driveway', 'Available for £179,995', '£8,000 towards your deposit'], ['53', 'Leitrim', 'plot-leitrim', '2 Bed Semi-Detached House', 'Double Allocated Parking Space', 'Available from: £92,498*', 'shared ownership available', true], ['233', 'Kilkenny', 'plot-kilkenny', '3 Bed Detached House', 'Single Attached Garage', 'Available for £222,995', 'flooring included'], ['50', 'Fergus', 'plot-fergus', '3 Bed Semi-Detached House', 'Single Integral Garage', 'Available for £229,995'], ['177', 'Lucan', 'plot-lucan', '3 Bed Semi Detached House', 'Double Allocated Parking Space', 'Available from: £114,998*', 'shared ownership available', true], ['179', 'Longford', 'plot-longford', '4 bedroom detached home', 'Single Attached Garage', 'Available for £279,995', '£8,000 towards moving costs']];
function SubNav() {
  const [a, setA] = React.useState('Overview');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px',
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--gl-forest-900)'
    }
  }, "Harriers Croft ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 400,
      color: 'var(--text-muted)'
    }
  }, "\u2013 PE20 2JX")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, ['Overview', 'Availability', 'Siteplan', 'Community', 'Affordability'].map(l => /*#__PURE__*/React.createElement(SubLink, {
    key: l,
    on: a === l,
    onClick: () => setA(l)
  }, l)), /*#__PURE__*/React.createElement(DB, {
    size: "sm",
    style: {
      height: 22,
      padding: '0 10px',
      fontSize: 12
    }
  }, "Enquire"))));
}
function SubLink({
  on,
  onClick,
  children
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onClick();
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      fontSize: 12,
      fontWeight: 700,
      textDecoration: 'none',
      color: on || h ? 'var(--gl-green-500)' : 'var(--gl-forest-900)'
    }
  }, children);
}
function ActionTile({
  icon,
  label,
  tone
}) {
  const [h, setH] = React.useState(false);
  const mint = tone === 'slate';
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      flex: 1,
      padding: '18px 8px 14px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      borderLeft: '1px solid ' + (mint ? 'rgba(255,255,255,.12)' : 'var(--border-default)'),
      cursor: 'pointer',
      background: h ? mint ? 'rgba(255,255,255,.06)' : 'var(--surface-muted)' : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: mint ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: icon,
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      lineHeight: 1.1,
      textAlign: 'center',
      color: mint ? '#fff' : 'var(--gl-forest-900)',
      whiteSpace: 'pre-line'
    }
  }, label));
}
function DevHero() {
  const rows = [['1 Bed Homes', 'Sold Out'], ['2 Bed Homes', 'From £92,498'], ['3 Bed Homes', 'From £114,998'], ['4 Bed Homes', 'From £279,995'], ['Tenure', 'Freehold & Leasehold']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '64px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 60,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-slate-600)',
      color: '#fff',
      fontSize: 9,
      textAlign: 'center',
      padding: '4px 20px'
    }
  }, "Images shown are for illustrative purposes only. Some elements may be AI enhanced. Optional upgrades may be shown and are available at an additional cost."), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-forest-900)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      height: 88
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: 'var(--gl-mint-500)'
    }
  }, "Part ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff'
    }
  }, "Exchange"), " Event"), /*#__PURE__*/React.createElement("span", {
    style: {
      border: '1.5px solid var(--gl-mint-500)',
      borderRadius: 8,
      color: '#fff',
      fontWeight: 700,
      padding: '8px 40px'
    }
  }, "10 October")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: P + 'harriers-croft-lake.png',
    alt: "",
    style: {
      width: '100%',
      display: 'block',
      aspectRatio: '2/1',
      objectFit: 'cover'
    }
  }), ['chevron-left', 'chevron-right'].map((c, j) => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      position: 'absolute',
      top: '50%',
      [j ? 'right' : 'left']: 12,
      marginTop: -13,
      width: 26,
      height: 26,
      borderRadius: '50%',
      background: 'rgba(0,0,0,.35)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: c,
    size: 16
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-green-500)',
      color: '#fff',
      fontSize: 12,
      fontWeight: 600,
      textAlign: 'center',
      padding: '6px'
    }
  }, "Why wait any longer? Discover how Part Exchange could help you move sooner.")), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: 'var(--gl-forest-900)',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      lineHeight: 1.1
    }
  }, "Harriers Croft"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 400
    }
  }, "Sutterton, Lincolnshire"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      marginTop: 18
    }
  }, "Station Road, Sutterton, PE20 2JX")), rows.map(([a, b], j) => /*#__PURE__*/React.createElement("div", {
    key: a,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 8,
      padding: '3px 0',
      borderBottom: '1px solid var(--border-strong)',
      color: 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement("span", null, a), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: j && j < 4 ? 700 : 400,
      color: j === 0 ? 'var(--text-subtle)' : j < 4 ? 'var(--gl-green-500)' : 'var(--gl-forest-900)'
    }
  }, b))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      fontSize: 11,
      color: 'var(--gl-forest-900)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, "Our sales centre and show homes are open 10am until 5pm Thursday to Monday."), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      fontSize: 11,
      color: 'var(--gl-forest-900)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, "Contact sales team ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--gl-green-500)',
      marginLeft: 4
    }
  }, "01205 331 445")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(ActionTile, {
    icon: "arrow-right",
    label: 'Enquire\nNow'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "calendar",
    label: 'Request an\nAppointment'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "download",
    label: 'Download\nBrochure'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "calculator",
    label: 'Mortgage\nCalculator'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      marginTop: 20,
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--gl-green-500)'
    }
  }, "Explore ", /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      background: 'var(--gl-green-500)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: "arrow-down",
    size: 15
  }))))));
}
function SchemesBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#f6b6b7',
      padding: '56px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 60,
      alignItems: 'center',
      color: '#b5135a'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      marginBottom: 100
    }
  }, "Schemes and Offers"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      lineHeight: 1.15,
      marginBottom: 48
    }
  }, "We could be your guaranteed buyer with Part Exchange, enabling a quick and hassle-free move."), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: '#b5135a',
      fontWeight: 700,
      fontSize: 18
    }
  }, "Find out more")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 270
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-10px -20px',
      background: 'rgba(255,255,255,.18)',
      transform: 'rotate(8deg)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      background: 'var(--gl-forest-900) url(' + P + 'kitchen-interior.png) center/cover',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 40px',
      color: '#fff',
      textShadow: '0 1px 4px rgba(0,0,0,.4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "100% Part Exchange"), ['No delays', 'No estate agency fees', 'No chains'].map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      fontSize: 18
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: "circle-check",
    size: 18,
    color: "var(--gl-mint-500)"
  }), t))))));
}
function PlotCard({
  p
}) {
  const [no, name, img, l1, l2, price, band, so] = p;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--gl-forest-900)',
      fontSize: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: P + img + '.png',
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '200/117',
      objectFit: 'cover',
      display: 'block'
    }
  }), band && /*#__PURE__*/React.createElement("div", {
    style: {
      background: so ? 'var(--gl-slate-600)' : '#00664f',
      color: '#fff',
      fontSize: 9,
      fontWeight: 600,
      textAlign: 'center',
      padding: '3px 0'
    }
  }, band)), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '12px 0 10px',
      fontSize: 13,
      color: 'var(--gl-green-500)'
    }
  }, /*#__PURE__*/React.createElement("b", null, "Plot ", no), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#8fbf8a'
    }
  }, "\u2013 ", name)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      border: '1px solid var(--gl-green-500)',
      borderRadius: 2,
      padding: '4px 8px',
      fontSize: 9,
      color: 'var(--gl-green-500)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: "video",
    size: 12
  }), "View virtual tour"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '12px 0',
      lineHeight: 1.4
    }
  }, l1, /*#__PURE__*/React.createElement("br", null), l2), /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: 11
    }
  }, price), so && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 7.5,
      marginTop: 10,
      lineHeight: 1.3
    }
  }, "* Price shown based on a ", /*#__PURE__*/React.createElement("b", null, "50%"), " share of the full purchase price. T&Cs apply.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Eligibility Criteria applies, speak to our Sales Executive for more information"));
}
function Available() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '40px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      textAlign: 'center',
      fontSize: 18,
      fontWeight: 600,
      marginBottom: 28
    }
  }, "Available homes for sale at Harriers Croft"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,1fr)',
      gap: 20,
      rowGap: 48
    }
  }, PLOTS.map(p => /*#__PURE__*/React.createElement(PlotCard, {
    key: p[0],
    p: p
  })))));
}
function SpendTile({
  bg,
  ink,
  title,
  body,
  hover,
  hoverInk = '#fff',
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      flex: 1,
      background: bg,
      padding: '0 64px',
      display: 'flex',
      alignItems: 'center',
      gap: 48,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 600,
      color: ink,
      marginBottom: 28
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: ink
    }
  }, body)), /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: 38,
      height: 38,
      flex: 'none',
      background: h ? hover : 'rgba(255,255,255,.22)',
      color: h ? hoverInk : '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2,
      transition: 'background var(--dur-base)'
    }
  }, /*#__PURE__*/React.createElement(DI, {
    name: "arrow-right",
    size: 20
  })));
}
function SpendSplit({
  onRegister
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '30px 0 60px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      textAlign: 'center',
      fontSize: 18,
      fontWeight: 500,
      marginBottom: 32
    }
  }, "How much could you spend on a new home?"), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      height: 712
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SpendTile, {
    hover: "var(--gl-forest-900)",
    bg: "var(--gl-mint-500)",
    ink: "var(--gl-forest-900)",
    title: "Mortgage calculator",
    body: "Find out how much you could spend on a new home with our clever mortgage calculator."
  }), /*#__PURE__*/React.createElement(SpendTile, {
    hover: "#fff",
    hoverInk: "var(--gl-forest-900)",
    bg: "var(--gl-forest-900)",
    ink: "#fff",
    title: "Register your interest",
    body: "Sign up and let us know what type of information you'd like to receive.",
    onClick: onRegister
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: P + 'living-room.png',
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))));
}
function CallYourOwn() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      minHeight: 400
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: P + 'family-laughing.png',
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-slate-600)',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 60px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 300,
      marginBottom: 18
    }
  }, "Find somewhere to call ", /*#__PURE__*/React.createElement("b", null, "your own")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700
    }
  }, "Visit our sales centre"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      marginBottom: 28
    }
  }, "Station Road, Sutterton, PE20 2JX"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: 'rgba(255,255,255,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '14px 16px',
      fontSize: 10,
      borderBottom: '1px solid rgba(255,255,255,.12)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Contact sales team ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--gl-mint-500)'
    }
  }, "01205 331 445")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, "Opening hours ", /*#__PURE__*/React.createElement(DI, {
    name: "circle-plus",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(ActionTile, {
    tone: "slate",
    icon: "arrow-right",
    label: 'Enquire\nNow'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    tone: "slate",
    icon: "calendar",
    label: 'Request an\nAppointment'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    tone: "slate",
    icon: "download",
    label: 'Download\nBrochure'
  }), /*#__PURE__*/React.createElement(ActionTile, {
    tone: "slate",
    icon: "share-2",
    label: 'Share\nThis'
  })))));
}
function DevelopmentPage({
  onRegister
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(SubNav, null), /*#__PURE__*/React.createElement(DevHero, null), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '64px 0',
      textAlign: 'center',
      maxWidth: 820,
      margin: '0 auto',
      color: 'var(--gl-forest-900)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 500,
      marginBottom: 16
    }
  }, "New homes in Sutterton, Lincolnshire"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, "Thinking of moving but worried about selling your current home? With our Part Exchange event on 10 October, there's no better time to find out how we could help you move sooner.")), /*#__PURE__*/React.createElement(SchemesBand, null), /*#__PURE__*/React.createElement(Available, null), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--gl-mist-100)',
      padding: '0 0 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      padding: '22px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--gl-forest-900)'
    }
  }, "Widen your search"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10
    }
  }, "View other developments in Lincolnshire")), /*#__PURE__*/React.createElement(DB, {
    size: "sm"
  }, "Nearby developments")))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '40px 52px',
      textAlign: 'center',
      color: 'var(--text-muted)',
      fontSize: 13,
      border: '1px dashed var(--border-strong)',
      maxWidth: 1136,
      margin: '40px auto'
    }
  }, "Site plan, community map and transport sections \u2014 not recreated (interactive map content)."), /*#__PURE__*/React.createElement(SpendSplit, {
    onRegister: onRegister
  }), /*#__PURE__*/React.createElement(CallYourOwn, null));
}
window.DevelopmentPage = DevelopmentPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/DevelopmentPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
const {
  Icon: GFIcon
} = window.GleesonHomesDesignSystem_ad0648;
const GF_COLS = [['Discover Gleeson', ['Find your home', 'Our locations', 'Why Gleeson?', 'Community engagement', 'NHQC', 'Terms of Use', 'Privacy Notice', 'Cookie Policy', 'Special Terms and Conditions', 'Prize Draw Terms and Conditions', 'Modern Slavery Statement', 'Covenants', 'Our Policies', 'Image Disclaimer', 'Additional Fees']], ['Purchasing and schemes', ['Schemes and Offers', 'Deposit Contribution', 'Part Exchange', 'Smooth Move', 'Shared Ownership', 'Own New Rate Reducer']], ['Help and advice', ['First-time buyer guides', 'Existing homeowner guides', 'Our blogs', 'Press Centre', 'Customer Service', 'My Gleeson']]];
function ArrowBox({
  hover
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: 38,
      height: 38,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2,
      background: h ? hover : 'rgba(255,255,255,.22)',
      color: '#fff',
      cursor: 'pointer',
      transition: 'background var(--dur-base)'
    }
  }, /*#__PURE__*/React.createElement(GFIcon, {
    name: "arrow-right",
    size: 20
  }));
}
function Panel({
  bg,
  title,
  body,
  ink,
  hover,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      flex: 1,
      background: bg,
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 600,
      color: ink,
      marginBottom: 20
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: ink === '#fff' ? '#fff' : 'var(--gl-forest-700)',
      lineHeight: 1.5
    }
  }, body)), /*#__PURE__*/React.createElement(ArrowBox, {
    hover: hover
  }));
}
function SocialRow() {
  const s = [['facebook', 'Like us on', 'Facebook'], ['youtube', 'Watch us on', 'Youtube'], ['instagram', 'Follow us on', 'Instagram'], ['music-2', 'Watch us on', 'Tiktok'], ['pin', 'Pin us on', 'Pinterest']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 0 56px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 500,
      marginBottom: 18
    }
  }, "Join our online community"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 18
    }
  }, s.map(([i, a, b]) => /*#__PURE__*/React.createElement("a", {
    key: b,
    href: "#",
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      textDecoration: 'none',
      color: 'var(--gl-forest-900)',
      fontSize: 12,
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement(GFIcon, {
    name: i,
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gl-green-700)'
    }
  }, a), /*#__PURE__*/React.createElement("b", null, b)))));
}
function SiteFooter({
  onRegister
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 52px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      minHeight: 660
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 2,
      background: 'var(--gl-forest-900)',
      color: '#fff',
      padding: '64px 64px 56px',
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr 1fr',
      gap: 24,
      position: 'relative'
    }
  }, GF_COLS.map(([h, l]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      marginBottom: 18
    }
  }, h), l.map(x => /*#__PURE__*/React.createElement("a", {
    key: x,
    href: "#",
    style: {
      display: 'block',
      color: '#fff',
      textDecoration: 'none',
      fontSize: 15,
      lineHeight: '28px'
    }
  }, x)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 80,
      bottom: 64,
      fontSize: 15
    }
  }, "We're registered", /*#__PURE__*/React.createElement("br", null), "with ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: '#fff'
    }
  }, "NHQB"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    bg: "var(--gl-mint-500)",
    ink: "var(--gl-forest-900)",
    hover: "var(--gl-forest-900)",
    title: "Register your interest",
    body: "Sign up and let us know what type of information you'd like to receive.",
    onClick: onRegister
  }), /*#__PURE__*/React.createElement(Panel, {
    bg: "var(--gl-slate-600)",
    ink: "#fff",
    hover: "#f4a9a8",
    title: "My Gleeson",
    body: "Are you a Gleeson homeowner? Visit My Gleeson for access to customer service and support."
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 11,
      color: 'var(--gl-forest-900)',
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 Gleeson Homes 2026. All rights reserved"), /*#__PURE__*/React.createElement("span", null, "Sitemap"), /*#__PURE__*/React.createElement("span", null, "MJ Gleeson plc"), /*#__PURE__*/React.createElement("span", null, "Gleeson Land"), /*#__PURE__*/React.createElement("span", null, "Careers")));
}
Object.assign(window, {
  SiteFooter,
  SocialRow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
const {
  NavMenu: GHNavMenu,
  Icon: GHIcon
} = window.GleesonHomesDesignSystem_ad0648;
const GH_NAV = [{
  label: 'Find your home',
  items: ['Developments', 'Our locations', 'Move Sooner with Gleeson']
}, {
  label: 'Buying with Gleeson',
  items: ['First-time buyer guides', 'Existing homeowner guides', 'Buy to let', 'Buying process', 'Customer stories', 'Digital Library', 'NHQC']
}, {
  label: 'Discover Gleeson',
  items: ['Why Gleeson?', 'Community engagement', 'Our blogs', 'Press Centre']
}, {
  label: 'Schemes and Offers'
}, {
  label: 'Contact us',
  items: ['Customer Service', 'Register your interest']
}];
function SiteHeader({
  onNavigate
}) {
  const [open, setOpen] = React.useState(null);
  const [hov, setHov] = React.useState(null);
  const [foc, setFoc] = React.useState(null);
  React.useEffect(() => {
    const c = () => {
      setOpen(null);
      setFoc(null);
    };
    document.addEventListener('click', c);
    return () => document.removeEventListener('click', c);
  }, []);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: 'var(--gl-forest-900)',
      height: 62,
      position: 'relative',
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      height: '100%',
      padding: '0 52px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.svg",
    alt: "Gleeson",
    style: {
      height: 22,
      cursor: 'pointer'
    },
    onClick: () => onNavigate('home')
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 18,
      height: '100%'
    }
  }, GH_NAV.map((n, i) => /*#__PURE__*/React.createElement("div", {
    key: n.label,
    onMouseEnter: () => setHov(i),
    onMouseLeave: () => setHov(null),
    onClick: e => {
      e.stopPropagation();
      setFoc(i);
      if (n.items) setOpen(open === i ? null : i);
    },
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      cursor: 'pointer',
      color: '#fff',
      fontSize: 14,
      fontWeight: 500
    }
  }, n.label, n.items && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      marginLeft: 4,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: hov === i ? 'var(--gl-mint-500)' : foc === i ? 'transparent' : 'rgba(255,255,255,.2)',
      boxShadow: foc === i ? 'inset 0 0 0 2px #f2d13b' : 'none',
      color: '#fff',
      transition: 'background var(--dur-base)'
    }
  }, /*#__PURE__*/React.createElement(GHIcon, {
    name: open === i ? 'chevron-up' : 'chevron-down',
    size: 13
  })), open === i && n.items && /*#__PURE__*/React.createElement(GHNavMenu, {
    style: {
      position: 'absolute',
      top: 54,
      left: '50%',
      transform: 'translateX(-50%)'
    },
    align: "left",
    items: n.items,
    onSelect: it => {
      setOpen(null);
      onNavigate(it === 'Community engagement' ? 'community' : it === 'Developments' ? 'development' : 'home');
    }
  }))))));
}
window.SiteHeader = SiteHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomePage.jsx
try { (() => {
const {
  Button: HB,
  Tabs: HT,
  Accordion: HA,
  Switch: HS,
  Icon: HI
} = window.GleesonHomesDesignSystem_ad0648;
function SearchBar() {
  const [d, setD] = React.useState(30);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px 0 20px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      fontWeight: 500,
      marginBottom: 28
    }
  }, "Find your new home"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(HT, {
    variant: "segment",
    items: [{
      value: 'p',
      label: 'Postcode',
      eyebrow: 'Search by'
    }, {
      value: 'r',
      label: 'Region',
      eyebrow: 'Search by'
    }, {
      value: 'd',
      label: 'Development',
      eyebrow: 'Search by'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 32,
      marginTop: 30,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      width: 400,
      borderBottom: '2px solid var(--gl-mint-500)',
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Type Development / Location / Postcode",
    style: {
      border: 'none',
      outline: 'none',
      width: '100%',
      font: 'inherit',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--gl-forest-900)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 240,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontWeight: 600,
      color: 'var(--gl-forest-900)'
    }
  }, "Distance within: ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--text-muted)'
    }
  }, d, " Miles")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "5",
    max: "100",
    value: d,
    onChange: e => setD(+e.target.value),
    style: {
      width: '100%',
      accentColor: 'var(--gl-green-500)'
    }
  })), /*#__PURE__*/React.createElement(HB, {
    variant: "accent",
    size: "sm",
    onClick: () => setD(30)
  }, "Reset"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(HS, {
    label: "Map / List",
    defaultChecked: true
  }))));
}
function Hero({
  onGo
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      height: 370,
      marginTop: 16,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/development-street.png",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,.18)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 34,
      fontWeight: 700
    }
  }, "Why wait ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gl-mint-500)'
    }
  }, "any longer?")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      marginBottom: 44
    }
  }, "Be settled in your new home for Christmas"), /*#__PURE__*/React.createElement(HB, {
    variant: "brand",
    size: "sm",
    onClick: onGo
  }, "Show me all developments")));
}
function Intro({
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 0',
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 32,
      fontWeight: 400,
      marginBottom: 28
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--gl-forest-900)',
      fontWeight: 300,
      display: 'grid',
      gap: 22
    }
  }, children));
}
function SchemesSplit() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      minHeight: 'max(560px, 35.2vw)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/kitchen-interior.png",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: '38.5%',
      height: '27.5%',
      background: 'rgba(0,59,48,.72)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 5.2vw'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: 'max(32px, 3.4vw)',
      fontWeight: 700,
      letterSpacing: '-.01em',
      lineHeight: 1,
      whiteSpace: 'nowrap'
    }
  }, "Why wait ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gl-mint-500)'
    }
  }, "any longer?")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--gl-forest-900)',
      color: '#fff',
      padding: 'max(48px, 5vw) 5.2vw max(48px, 5vw) 5vw'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 28,
      fontWeight: 500,
      lineHeight: 1.2,
      marginBottom: 26
    }
  }, "A brand-new home could be closer than you think"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: '24px',
      marginBottom: 24
    }
  }, "With great value, energy-efficient features and a range of schemes designed to help make moving easier, there's never been a better time to start your next chapter."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: '24px',
      marginBottom: 48
    }
  }, "Whether you're buying your first home, moving up the property ladder or simply looking for a fresh start, we could help you get settled into your new home in time for 2027."), /*#__PURE__*/React.createElement(HA, {
    dark: true,
    size: "lg",
    items: [{
      title: 'No deposit? No problem.',
      content: /*#__PURE__*/React.createElement("span", null, "We could ", /*#__PURE__*/React.createElement("a", {
        href: "#",
        style: {
          color: '#fff'
        }
      }, "contribute up to 5% towards your deposit"), ", reducing the amount you need to save and helping you get moving sooner.")
    }, {
      title: 'Part Exchange',
      content: 'We could buy your current home, so you can move without the hassle of a chain.'
    }, {
      title: 'Nothing compares to new',
      content: 'Energy-efficient features, a 10-year warranty and a home ready for you to make your own.'
    }]
  })));
}
function MediaRow({
  dark,
  img,
  title,
  body,
  cta,
  reverse
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: dark ? 'var(--gl-forest-900)' : '#fff',
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: '0 auto',
      display: 'flex',
      flexDirection: reverse ? 'row-reverse' : 'row',
      alignItems: 'center',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    style: {
      width: 440,
      aspectRatio: reverse ? '3/2' : '1',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 26,
      fontWeight: 500,
      color: dark ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)',
      marginBottom: 22
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: dark ? '#fff' : 'var(--gl-forest-900)',
      marginBottom: 40
    }
  }, body), /*#__PURE__*/React.createElement(HB, {
    size: "sm",
    variant: dark ? 'onDark' : 'primary'
  }, cta))));
}
function WidenSearch() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gl-forest-900)',
      padding: '28px 64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--gl-mint-500)',
      fontSize: 26,
      fontWeight: 500
    }
  }, "Widen your search"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: 15
    }
  }, "Explore our locations")), /*#__PURE__*/React.createElement(HB, {
    size: "sm",
    variant: "onDark"
  }, "Our locations")));
}
function HomePage({
  onToast
}) {
  const wrap = {
    maxWidth: 1240,
    margin: '0 auto',
    padding: '0 52px'
  };
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(SearchBar, null), /*#__PURE__*/React.createElement(Hero, {
    onGo: () => onToast('Showing all developments')
  }), /*#__PURE__*/React.createElement(Intro, {
    title: "Affordable new build homes for sale across the UK"
  }, /*#__PURE__*/React.createElement("p", null, "We build the right homes, in the right places, at the right price - delivering exceptional value without compromising on quality"))), /*#__PURE__*/React.createElement(SchemesSplit, null), /*#__PURE__*/React.createElement(MediaRow, {
    reverse: true,
    img: "../../assets/photos/kitchen-interior.png",
    title: "Move sooner with Gleeson",
    body: "Find your new home sooner with Gleeson. Explore a selection of homes at the final stages of build, helping you take the next step towards homeownership without the wait.",
    cta: "Explore our homes"
  }), /*#__PURE__*/React.createElement(MediaRow, {
    dark: true,
    img: "../../assets/photos/customer-laptop.png",
    title: "Their journey, in their words",
    body: "Read our customers' home buying stories to hear more about their experiences and why they chose a Gleeson home.",
    cta: "Read our customers' stories here"
  }), /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(WidenSearch, null)));
}
window.HomePage = HomePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomePage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.MediaSplit = __ds_scope.MediaSplit;

__ds_ns.StatCircle = __ds_scope.StatCircle;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.NavMenu = __ds_scope.NavMenu;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.DevelopmentCard = __ds_scope.DevelopmentCard;

})();
