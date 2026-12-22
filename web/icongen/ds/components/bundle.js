/* @ds-bundle: {"format":4,"namespace":"ACKODesignSystem_cdd7cc","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"AccordionItem","sourcePath":"components/display/Accordion.jsx"},{"name":"Accordion","sourcePath":"components/display/Accordion.jsx"},{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"CounterBadge","sourcePath":"components/display/Badge.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"IconTile","sourcePath":"components/display/IconTile.jsx"},{"name":"Table","sourcePath":"components/display/Table.jsx"},{"name":"TableHeader","sourcePath":"components/display/Table.jsx"},{"name":"TableBody","sourcePath":"components/display/Table.jsx"},{"name":"TableRow","sourcePath":"components/display/Table.jsx"},{"name":"TableHead","sourcePath":"components/display/Table.jsx"},{"name":"TableCell","sourcePath":"components/display/Table.jsx"},{"name":"TableCaption","sourcePath":"components/display/Table.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Progress","sourcePath":"components/feedback/Progress.jsx"},{"name":"ToastProvider","sourcePath":"components/feedback/Toast.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Field","sourcePath":"components/inputs/Field.jsx"},{"name":"Form","sourcePath":"components/inputs/Form.jsx"},{"name":"FormItem","sourcePath":"components/inputs/Form.jsx"},{"name":"FormLabel","sourcePath":"components/inputs/Form.jsx"},{"name":"FormMessage","sourcePath":"components/inputs/Form.jsx"},{"name":"InputGroup","sourcePath":"components/inputs/InputGroup.jsx"},{"name":"Label","sourcePath":"components/inputs/Label.jsx"},{"name":"OtpInput","sourcePath":"components/inputs/OtpInput.jsx"},{"name":"TextInput","sourcePath":"components/inputs/TextInput.jsx"},{"name":"Textarea","sourcePath":"components/inputs/Textarea.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"ScrollArea","sourcePath":"components/layout/ScrollArea.jsx"},{"name":"Separator","sourcePath":"components/layout/Separator.jsx"},{"name":"Skeleton","sourcePath":"components/layout/Skeleton.jsx"},{"name":"Surface","sourcePath":"components/layout/Surface.jsx"},{"name":"BottomNav","sourcePath":"components/navigation/BottomNav.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"Navbar","sourcePath":"components/navigation/Navbar.jsx"},{"name":"NavigationWizard","sourcePath":"components/navigation/NavigationWizard.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"Steps","sourcePath":"components/navigation/Steps.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlays/Dialog.jsx"},{"name":"Drawer","sourcePath":"components/overlays/Drawer.jsx"},{"name":"Calendar","sourcePath":"components/pickers/Calendar.jsx"},{"name":"DateInput","sourcePath":"components/pickers/Calendar.jsx"},{"name":"Dropdown","sourcePath":"components/pickers/Dropdown.jsx"},{"name":"Checkbox","sourcePath":"components/selection/Checkbox.jsx"},{"name":"Chip","sourcePath":"components/selection/Chip.jsx"},{"name":"RadioGroup","sourcePath":"components/selection/RadioGroup.jsx"},{"name":"Slider","sourcePath":"components/selection/Slider.jsx"},{"name":"Switch","sourcePath":"components/selection/Switch.jsx"},{"name":"Toggle","sourcePath":"components/selection/Toggle.jsx"},{"name":"ToggleGroup","sourcePath":"components/selection/Toggle.jsx"},{"name":"ToggleGroupItem","sourcePath":"components/selection/Toggle.jsx"},{"name":"Typography","sourcePath":"components/type/Typography.jsx"}],"sourceHashes":{"assets/icons.js":"cb0902d673b9","components/buttons/Button.jsx":"de42d52038f1","components/display/Accordion.jsx":"c9e1a63bf192","components/display/Avatar.jsx":"a7d992a15bdd","components/display/Badge.jsx":"099172dddf0b","components/display/IconTile.jsx":"aa9d339bf7c9","components/display/Table.jsx":"3169f1e5494f","components/feedback/Alert.jsx":"504921bfd76c","components/feedback/Progress.jsx":"f8aa6c2a7db2","components/feedback/Toast.jsx":"f0b4b5ac109c","components/feedback/Tooltip.jsx":"4cc4bf82e251","components/inputs/Field.jsx":"c67931711a95","components/inputs/Form.jsx":"0ec348651285","components/inputs/InputGroup.jsx":"eb9ceb883445","components/inputs/Label.jsx":"579d8acc93a6","components/inputs/OtpInput.jsx":"56dce99e751c","components/inputs/TextInput.jsx":"13fa5385e49a","components/inputs/Textarea.jsx":"6f44799f5c96","components/layout/Card.jsx":"b2a01e309238","components/layout/ScrollArea.jsx":"e4b39298251e","components/layout/Separator.jsx":"446c7bce2e97","components/layout/Skeleton.jsx":"f46d08e987b3","components/layout/Surface.jsx":"23eea54d6b69","components/navigation/BottomNav.jsx":"5f524f8d0970","components/navigation/Breadcrumb.jsx":"186710552ca5","components/navigation/Navbar.jsx":"b6667cf2b90a","components/navigation/NavigationWizard.jsx":"e52a1886ef52","components/navigation/Pagination.jsx":"725886da565f","components/navigation/Steps.jsx":"8bdc621c7a05","components/navigation/Tabs.jsx":"06330e9481d0","components/overlays/Dialog.jsx":"81fa8e5e890c","components/overlays/Drawer.jsx":"0472fa27983e","components/pickers/Calendar.jsx":"cc8f4c0e0316","components/pickers/Dropdown.jsx":"d80d676212aa","components/selection/Checkbox.jsx":"32e2dca5caab","components/selection/Chip.jsx":"335bdf58bd5a","components/selection/RadioGroup.jsx":"69e628918981","components/selection/Slider.jsx":"ebf0fc875f7b","components/selection/Switch.jsx":"5ffc1d5034b8","components/selection/Toggle.jsx":"0f7cd513963f","components/type/Typography.jsx":"ec029530bbfe","ui_kits/car-insurance-web/LandingPage.jsx":"c79169248e40","ui_kits/car-insurance-web/Sections.jsx":"8a0aabfe10d9","ui_kits/mobile-app/HomeScreen.jsx":"c2e8432ff096"},"inlinedExternals":[],"unexposedExports":[{"name":"useFormContext","sourcePath":"components/inputs/Form.jsx"},{"name":"useToast","sourcePath":"components/feedback/Toast.jsx"}]} */

(() => {

const __ds_ns = (window.ACKODesignSystem_cdd7cc = window.ACKODesignSystem_cdd7cc || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/icons.js
try { (() => {
/* Icon helper — renders Lucide icons (the set used throughout ACKO's storybook examples via lucide-react).
   Requires React + https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js loaded first.
   Usage: <AckoIcon name="Car" size={20} /> */
(function () {
  function AckoIcon(props) {
    var name = props.name,
      size = props.size || 20,
      sw = props.strokeWidth || 2;
    var lib = window.lucide && window.lucide.icons || {};
    var node = lib[name];
    if (!node) return null;
    var kids = Array.isArray(node[0]) ? node : node[2] || [];
    return React.createElement('svg', {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: sw,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      style: props.style,
      className: props.className
    }, kids.map(function (k, i) {
      return React.createElement(k[0], Object.assign({
        key: i
      }, k[1]));
    }));
  }
  window.AckoIcon = AckoIcon;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/icons.js", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Button
   Ported from @acko/button (acko-design-system-react, v2_migration). Styling: css/components/button.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Button.types ----

// ---- Button.constants ----
/**
 * Mirrors the Figma Button `Type` property (Umbrella DS 2.0, node 13566:4228).
 * `*-on-dark` variants use static tokens and are meant for dark / brand /
 * image surfaces only.
 */
const BUTTON_VARIANTS = ["primary", "secondary", "ghost", "link", "destructive-low", "destructive-high", "primary-on-dark", "secondary-on-dark", "ghost-on-dark", "link-on-dark", "destructive-on-dark", "white", "translucent"];

/** Figma Button `Size` values, smallest to largest (32–64px). */
const BUTTON_SIZES = ["xs", "sm", "md", "lg", "xl"];

/** Values used when `variant` / `size` are not passed. */
const BUTTON_DEFAULTS = {
  variant: "primary",
  size: "md"
};

// ---- Button.classes ----
/** Builds the `acko-button*` class list for the root `<button>`. Internal. */
function getButtonClassName({
  variant,
  size,
  disabled,
  loading,
  iconOnly,
  fullWidth,
  className
}) {
  return clsx("acko-button", `acko-button-${variant}`, `acko-button-${size}`, {
    "acko-button-disabled": disabled,
    "acko-button-loading": loading,
    "acko-button-icon-only": iconOnly,
    "acko-button-full-width": fullWidth
  }, className);
}

/** Label classes; `sr-only` keeps the label as the accessible name for icon-only buttons. Internal. */
function getButtonLabelClassName(iconOnly) {
  return clsx("acko-button-label", iconOnly && "sr-only");
}

// ---- Button ----
function ButtonIcon({
  side,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `acko-button-icon acko-button-icon-${side}`,
    "aria-hidden": "true"
  }, children);
}

/**
 * Primary action trigger — Figma Umbrella DS 2.0 → Button (13566:4228):
 * 13 types × 4 states × 5 sizes × 2 content.
 *
 * Renders a native `<button>` (ref forwarded) styled by `@acko/css/button.css`,
 * which the app must import once.
 *
 * @example
 * <Button onClick={pay}>Continue</Button>
 *
 * @example
 * <Button variant="secondary" iconLeft={<Check />}>Confirm</Button>
 *
 * @example
 * // Icon only: children becomes the accessible name
 * <Button variant="translucent" iconOnly iconRight={<X />}>Close</Button>
 *
 * @see {@link ButtonProps} for every prop.
 */
const Button = forwardRef(({
  variant = BUTTON_DEFAULTS.variant,
  size = BUTTON_DEFAULTS.size,
  loading = false,
  iconLeft,
  iconRight,
  iconOnly = false,
  fullWidth = false,
  notification = false,
  type = "button",
  className,
  children,
  disabled,
  ...props
}, ref) => {
  const isDisabled = disabled || loading;
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    type: type,
    className: getButtonClassName({
      variant,
      size,
      disabled: isDisabled,
      loading,
      iconOnly,
      fullWidth,
      className
    }),
    disabled: isDisabled,
    "aria-busy": loading || undefined,
    "aria-disabled": isDisabled || undefined
  }, props), /*#__PURE__*/React.createElement("span", {
    className: "acko-button-content"
  }, iconLeft ? /*#__PURE__*/React.createElement(ButtonIcon, {
    side: "left"
  }, iconLeft) : null, /*#__PURE__*/React.createElement("span", {
    className: getButtonLabelClassName(iconOnly)
  }, children), iconRight ? /*#__PURE__*/React.createElement(ButtonIcon, {
    side: "right"
  }, iconRight) : null), loading ? /*#__PURE__*/React.createElement("span", {
    className: "acko-button-loading-dots",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-button-loading-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "acko-button-loading-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "acko-button-loading-dot"
  })) : null, notification ? /*#__PURE__*/React.createElement("span", {
    className: "acko-button-notification-dot",
    "aria-hidden": "true"
  }) : null);
});
Button.displayName = "Button";
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/display/Table.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Table
   Ported from @acko/table (acko-design-system-react, v2_migration). Styling: css/components/table.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Table ----
const Table = forwardRef(({
  striped = false,
  hoverable = false,
  className,
  children,
  ...props
}, ref) => /*#__PURE__*/React.createElement("div", {
  className: "acko-table-wrapper"
}, /*#__PURE__*/React.createElement("table", _extends({
  ref: ref,
  className: clsx("acko-table", striped && "acko-table-striped", hoverable && "acko-table-hoverable", className)
}, props), children)));
Table.displayName = "Table";
const TableHeader = forwardRef(({
  className,
  ...props
}, ref) => /*#__PURE__*/React.createElement("thead", _extends({
  ref: ref,
  className: clsx("acko-table-header", className)
}, props)));
TableHeader.displayName = "TableHeader";
const TableBody = forwardRef(({
  className,
  ...props
}, ref) => /*#__PURE__*/React.createElement("tbody", _extends({
  ref: ref,
  className: clsx("acko-table-body", className)
}, props)));
TableBody.displayName = "TableBody";
const TableRow = forwardRef(({
  className,
  ...props
}, ref) => /*#__PURE__*/React.createElement("tr", _extends({
  ref: ref,
  className: clsx("acko-table-row", className)
}, props)));
TableRow.displayName = "TableRow";
const TableHead = forwardRef(({
  className,
  scope = "col",
  ...props
}, ref) => /*#__PURE__*/React.createElement("th", _extends({
  ref: ref,
  className: clsx("acko-table-head", className),
  scope: scope
}, props)));
TableHead.displayName = "TableHead";
const TableCell = forwardRef(({
  className,
  ...props
}, ref) => /*#__PURE__*/React.createElement("td", _extends({
  ref: ref,
  className: clsx("acko-table-cell", className)
}, props)));
TableCell.displayName = "TableCell";
const TableCaption = forwardRef(({
  className,
  ...props
}, ref) => /*#__PURE__*/React.createElement("caption", _extends({
  ref: ref,
  className: clsx("acko-table-caption", className)
}, props)));
TableCaption.displayName = "TableCaption";
Object.assign(__ds_scope, { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Table.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Toast
   Ported from @acko/toast (acko-design-system-react, v2_migration). Styling: css/components/toast.css via styles.css */
const {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Toast ----
// ─── Types ───────────────────────────────────────────────────────────────────

// ─── Toast function type ──────────────────────────────────────────────────────

// ─── Context ─────────────────────────────────────────────────────────────────

const ToastContext = createContext(null);

// ─── Icon glyphs ─────────────────────────────────────────────────────────────

const variantIcon = {
  neutral: "●",
  success: "✓",
  error: "✕",
  warning: "!",
  info: "i",
  loading: null // rendered as spinner
};
let toastCounter = 0;
function generateId() {
  return `acko-toast-${Date.now()}-${toastCounter++}`;
}

// ─── ToastProvider ────────────────────────────────────────────────────────────

function ToastProvider({
  children,
  position = "bottom-center",
  maxVisible = 3,
  defaultDuration = 4000
}) {
  const [items, setItems] = useState([]);
  const timersRef = useRef(new Map());
  const clearTimer = useCallback(id => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);
  const removeItem = useCallback(id => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);
  const dismiss = useCallback(id => {
    clearTimer(id);
    // Trigger exit animation then remove
    setItems(prev => prev.map(item => item.id === id ? {
      ...item,
      exiting: true
    } : item));
  }, [clearTimer]);
  const dismissAll = useCallback(() => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current.clear();
    setItems(prev => prev.map(item => ({
      ...item,
      exiting: true
    })));
  }, []);
  const addToast = useCallback(options => {
    const id = options.id ?? generateId();
    const duration = options.duration ?? defaultDuration;
    const item = {
      id,
      shape: options.shape ?? "card",
      variant: options.variant ?? "neutral",
      title: options.title,
      description: options.description,
      action: options.action,
      onAction: options.onAction,
      dismissible: options.dismissible ?? true,
      onDismiss: options.onDismiss,
      duration,
      showProgress: options.showProgress ?? false,
      position: options.position,
      exiting: false
    };
    setItems(prev => {
      const withoutDup = prev.filter(t => t.id !== id);
      const next = [...withoutDup, item];
      if (next.length > maxVisible) {
        // evict oldest (first in array)
        const evicted = next.slice(0, next.length - maxVisible);
        evicted.forEach(t => clearTimer(t.id));
        return next.slice(next.length - maxVisible);
      }
      return next;
    });
    clearTimer(id);
    if (duration > 0) {
      timersRef.current.set(id, setTimeout(() => dismiss(id), duration));
    }
    return id;
  }, [clearTimer, defaultDuration, dismiss, maxVisible]);
  const updateToast = useCallback((id, updates) => {
    setItems(prev => prev.map(item => item.id === id ? {
      ...item,
      ...updates
    } : item));
  }, []);

  // Build the imperative toast function
  const toast = useMemo(() => {
    const fn = options => addToast(options);
    fn.success = (title, options) => addToast({
      ...options,
      variant: "success",
      title
    });
    fn.error = (title, options) => addToast({
      ...options,
      variant: "error",
      title
    });
    fn.warning = (title, options) => addToast({
      ...options,
      variant: "warning",
      title
    });
    fn.info = (title, options) => addToast({
      ...options,
      variant: "info",
      title
    });
    fn.loading = (title, options) => addToast({
      ...options,
      variant: "loading",
      title,
      duration: 0,
      dismissible: false
    });
    fn.promise = async function (promise, messages, options) {
      const id = addToast({
        ...options,
        variant: "loading",
        title: messages.loading,
        duration: 0,
        dismissible: false
      });
      try {
        const result = await promise;
        const successTitle = typeof messages.success === "function" ? messages.success(result) : messages.success;
        updateToast(id, {
          variant: "success",
          title: successTitle,
          dismissible: true,
          exiting: false
        });
        // Restart auto-dismiss
        clearTimer(id);
        const duration = options?.duration ?? defaultDuration;
        if (duration > 0) {
          timersRef.current.set(id, setTimeout(() => dismiss(id), duration));
        }
        return result;
      } catch (err) {
        const errorTitle = typeof messages.error === "function" ? messages.error(err) : messages.error;
        updateToast(id, {
          variant: "error",
          title: errorTitle,
          dismissible: true,
          exiting: false
        });
        clearTimer(id);
        const duration = options?.duration ?? defaultDuration;
        if (duration > 0) {
          timersRef.current.set(id, setTimeout(() => dismiss(id), duration));
        }
        throw err;
      }
    };
    return fn;
  }, [addToast, clearTimer, defaultDuration, dismiss, updateToast]);

  // Cleanup on unmount
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }, []);
  const contextValue = useMemo(() => ({
    toast,
    dismiss,
    dismissAll
  }), [toast, dismiss, dismissAll]);
  return /*#__PURE__*/React.createElement(ToastContext.Provider, {
    value: contextValue
  }, children, /*#__PURE__*/React.createElement(ToastRegion, {
    items: items,
    defaultPosition: position,
    onDismiss: dismiss,
    onExited: removeItem
  }));
}
ToastProvider.displayName = "ToastProvider";

// ─── useToast ─────────────────────────────────────────────────────────────────

function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be called within a <ToastProvider>.");
  }
  return ctx;
}

// ─── ToastRegion ──────────────────────────────────────────────────────────────

function ToastRegion({
  items,
  defaultPosition,
  onDismiss,
  onExited
}) {
  // Group items by position
  const groups = useMemo(() => {
    const map = new Map();
    items.forEach(item => {
      const pos = item.position ?? defaultPosition;
      if (!map.has(pos)) map.set(pos, []);
      map.get(pos).push(item);
    });
    return map;
  }, [items, defaultPosition]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, Array.from(groups.entries()).map(([pos, toasts]) => /*#__PURE__*/React.createElement("div", {
    key: pos,
    className: "acko-toast-region",
    "data-position": pos,
    role: "status",
    "aria-live": "polite",
    "aria-atomic": "false"
  }, toasts.map(item => /*#__PURE__*/React.createElement(Toast, {
    key: item.id,
    shape: item.shape,
    variant: item.variant,
    title: item.title,
    description: item.description,
    action: item.action,
    onAction: item.onAction,
    dismissible: item.dismissible,
    onDismiss: () => onDismiss(item.id),
    duration: item.duration,
    showProgress: item.showProgress,
    "data-exiting": item.exiting ? "true" : undefined,
    onAnimationEnd: e => {
      if (item.exiting && e.animationName.includes("acko-toast-exit")) {
        onExited(item.id);
      }
    },
    role: item.variant === "error" ? "alert" : undefined,
    "aria-live": item.variant === "error" ? "assertive" : undefined
  })))));
}

// ─── Toast ────────────────────────────────────────────────────────────────────

const Toast = forwardRef(function Toast({
  shape = "card",
  variant = "neutral",
  title,
  description,
  action,
  onAction,
  dismissible = true,
  onDismiss,
  duration = 4000,
  showProgress = false,
  className,
  ...rest
}, ref) {
  const showProgressBar = showProgress && shape === "card" && duration > 0;
  const handleAction = () => {
    onAction?.();
    onDismiss?.();
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: clsx("acko-toast", className),
    "data-shape": shape,
    "data-variant": variant
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "acko-toast-body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-toast-icon",
    "aria-hidden": "true"
  }, variant === "loading" ? /*#__PURE__*/React.createElement("span", {
    className: "acko-toast-spinner"
  }) : variantIcon[variant]), shape === "card" ? /*#__PURE__*/React.createElement("div", {
    className: "acko-toast-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-toast-title"
  }, title), description ? /*#__PURE__*/React.createElement("div", {
    className: "acko-toast-desc"
  }, description) : null, action ? /*#__PURE__*/React.createElement("button", {
    className: "acko-toast-action",
    type: "button",
    onClick: handleAction
  }, action) : null) :
  /*#__PURE__*/
  // Pill: icon + title inline only
  React.createElement("div", {
    className: "acko-toast-title"
  }, title), shape === "card" && dismissible ? /*#__PURE__*/React.createElement("button", {
    className: "acko-toast-dismiss",
    type: "button",
    "aria-label": "Dismiss notification",
    onClick: onDismiss
  }, "\xD7") : null), showProgressBar ? /*#__PURE__*/React.createElement("div", {
    className: "acko-toast-progress",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ProgressFill, {
    duration: duration
  })) : null);
});
Toast.displayName = "Toast";

// ─── ProgressFill ─────────────────────────────────────────────────────────────

function ProgressFill({
  duration
}) {
  const fillRef = useRef(null);
  useLayoutEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    // Start at 100% then animate to 0% over duration ms
    el.style.setProperty("--toast-duration", `${duration}ms`);
    // Force reflow so the transition starts from 100%
    el.getBoundingClientRect();
    el.classList.add("acko-toast-progress-fill--running");
    return () => {
      el.classList.remove("acko-toast-progress-fill--running");
    };
  }, [duration]);
  return /*#__PURE__*/React.createElement("div", {
    ref: fillRef,
    className: "acko-toast-progress-fill"
  });
}
Object.assign(__ds_scope, { ToastProvider, useToast, Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/* ACKO Design System — Tooltip
   Ported from @acko/tooltip (acko-design-system-react, v2_migration). Styling: css/components/tooltip.css via styles.css */
const {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState
} = React;
const createPortal = (...args) => window.ReactDOM.createPortal(...args);
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Tooltip ----

const SIDE_OFFSET = 8;
function setForwardedRef(ref, value) {
  if (typeof ref === "function") {
    ref(value);
    return;
  }
  if (ref) {
    ref.current = value;
  }
}
function getPosition(triggerRect, tooltipRect, side, align) {
  const verticalAlign = () => {
    if (align === "start") return triggerRect.left;
    if (align === "end") return triggerRect.right - tooltipRect.width;
    return triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
  };
  const horizontalAlign = () => {
    if (align === "start") return triggerRect.top;
    if (align === "end") return triggerRect.bottom - tooltipRect.height;
    return triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
  };
  switch (side) {
    case "bottom":
      return {
        left: verticalAlign(),
        top: triggerRect.bottom + SIDE_OFFSET
      };
    case "left":
      return {
        left: triggerRect.left - tooltipRect.width - SIDE_OFFSET,
        top: horizontalAlign()
      };
    case "right":
      return {
        left: triggerRect.right + SIDE_OFFSET,
        top: horizontalAlign()
      };
    case "top":
    default:
      return {
        left: verticalAlign(),
        top: triggerRect.top - tooltipRect.height - SIDE_OFFSET
      };
  }
}
const Tooltip = forwardRef(({
  content,
  title,
  variant = "default",
  size = "sm",
  side = "top",
  align = "center",
  showArrow = true,
  delayMs = 200,
  children,
  className
}, ref) => {
  const id = useId();
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);
  const timeoutRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({
    left: 0,
    top: 0
  });
  const clearOpenTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);
  const updatePosition = useCallback(() => {
    const triggerNode = triggerRef.current;
    const tooltipNode = tooltipRef.current;
    if (!triggerNode || !tooltipNode) return;
    setPosition(getPosition(triggerNode.getBoundingClientRect(), tooltipNode.getBoundingClientRect(), side, align));
  }, [align, side]);
  const show = useCallback(() => {
    clearOpenTimer();
    timeoutRef.current = setTimeout(() => setOpen(true), delayMs);
  }, [clearOpenTimer, delayMs]);
  const hide = useCallback(() => {
    clearOpenTimer();
    setOpen(false);
  }, [clearOpenTimer]);
  const handleKeyDown = event => {
    if (event.key === "Escape") hide();
  };
  useEffect(() => clearOpenTimer, [clearOpenTimer]);
  useEffect(() => {
    if (!open) return undefined;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);
  useEffect(() => {
    if (open) updatePosition();
  }, [content, title, open, updatePosition]);
  const tooltip = open && typeof document !== "undefined" ? createPortal(/*#__PURE__*/React.createElement("div", {
    ref: tooltipRef,
    id: id,
    className: clsx("acko-tooltip", `acko-tooltip-${side}`, `acko-tooltip-align-${align}`, `acko-tooltip-variant-${variant}`, `acko-tooltip-${size}`, !showArrow && "acko-tooltip-no-arrow", className),
    role: "tooltip",
    style: {
      left: position.left,
      top: position.top
    }
  }, title ? /*#__PURE__*/React.createElement("span", {
    className: "acko-tooltip-title"
  }, title) : null, /*#__PURE__*/React.createElement("span", {
    className: "acko-tooltip-content"
  }, content), showArrow ? /*#__PURE__*/React.createElement("span", {
    className: "acko-tooltip-arrow",
    "aria-hidden": "true"
  }) : null), document.body) : null;

  // UX REVIEW: high parity-risk — verify against Flutter render
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    ref: node => {
      triggerRef.current = node;
      setForwardedRef(ref, node);
    },
    className: "acko-tooltip-trigger",
    "aria-describedby": open ? id : undefined,
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
    onKeyDown: handleKeyDown
  }, children), tooltip);
});
Tooltip.displayName = "Tooltip";
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/inputs/Field.jsx
try { (() => {
/* ACKO Design System — Field
   Ported from @acko/field (acko-design-system-react, v2_migration). Styling: css/components/field.css via styles.css */
const {
  forwardRef,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Field ----
const Field = forwardRef(({
  label,
  required = false,
  helperText,
  errorText,
  disabled = false,
  htmlFor,
  className,
  children
}, ref) => {
  const [focused, setFocused] = useState(false);
  const handleFocus = () => {
    setFocused(true);
  };
  const handleBlur = event => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: clsx("acko-field", className),
    onFocus: handleFocus,
    onBlur: handleBlur
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    className: clsx("acko-field-label", focused && !disabled && "acko-field-label-focused", disabled && "acko-field-label-disabled")
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-field-required",
    "aria-hidden": "true"
  }, "*") : null) : null, children, errorText ? /*#__PURE__*/React.createElement("span", {
    className: "acko-field-error",
    role: "alert"
  }, errorText) : helperText ? /*#__PURE__*/React.createElement("span", {
    className: "acko-field-helper"
  }, helperText) : null);
});
Field.displayName = "Field";
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/Field.jsx", error: String((e && e.message) || e) }); }

// components/inputs/Form.jsx
try { (() => {
/* ACKO Design System — Form
   Ported from @acko/form (acko-design-system-react, v2_migration). Styling: css/components/form.css via styles.css */
const {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Form ----
const FormContext = createContext(null);
const FormItemContext = createContext(null);
const Form = forwardRef(({
  onSubmit,
  children,
  className,
  noValidate = true
}, ref) => {
  const [state, setState] = useState("idle");
  const [errors, setErrors] = useState({});
  const setError = useCallback((name, error) => {
    setErrors(current => {
      const next = {
        ...current
      };
      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }
      return next;
    });
    if (error) {
      setState("error");
    }
  }, []);
  const clearErrors = useCallback(() => {
    setErrors({});
    setState("idle");
  }, []);
  const contextValue = useMemo(() => ({
    state,
    errors,
    setError,
    clearErrors
  }), [clearErrors, errors, setError, state]);
  const handleSubmit = async event => {
    if (!onSubmit || state === "submitting") {
      return;
    }
    setState("submitting");
    try {
      await onSubmit(event);
      setState("success");
    } catch {
      setState("error");
    }
  };
  return /*#__PURE__*/React.createElement(FormContext.Provider, {
    value: contextValue
  }, /*#__PURE__*/React.createElement("form", {
    ref: ref,
    className: clsx("acko-form", className),
    noValidate: noValidate,
    "aria-busy": state === "submitting" || undefined,
    onSubmit: handleSubmit
  }, children));
});
Form.displayName = "Form";
const FormItem = forwardRef(({
  name,
  children,
  className
}, ref) => {
  const {
    errors
  } = useFormContext();
  const error = errors[name];
  const itemValue = useMemo(() => ({
    name,
    error
  }), [error, name]);
  return /*#__PURE__*/React.createElement(FormItemContext.Provider, {
    value: itemValue
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: clsx("acko-form-item", error && "acko-form-item-error", className)
  }, children, error ? /*#__PURE__*/React.createElement("p", {
    className: "acko-form-error-text",
    role: "alert"
  }, error.message) : null));
});
FormItem.displayName = "FormItem";
const FormLabel = forwardRef(({
  htmlFor,
  required = false,
  children,
  className
}, ref) => {
  return /*#__PURE__*/React.createElement("label", {
    ref: ref,
    className: clsx("acko-form-label", className),
    htmlFor: htmlFor
  }, children, required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-form-required",
    "aria-hidden": "true"
  }, "*") : null);
});
FormLabel.displayName = "FormLabel";
const FormMessage = forwardRef(({
  children,
  className
}, ref) => {
  const item = useContext(FormItemContext);
  if (item?.error) {
    return null;
  }
  return /*#__PURE__*/React.createElement("p", {
    ref: ref,
    className: clsx("acko-form-message", className)
  }, children);
});
FormMessage.displayName = "FormMessage";
function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used inside Form");
  }
  return context;
}
Object.assign(__ds_scope, { Form, FormItem, FormLabel, FormMessage, useFormContext });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/Form.jsx", error: String((e && e.message) || e) }); }

// components/inputs/InputGroup.jsx
try { (() => {
/* ACKO Design System — InputGroup
   Ported from @acko/input-group (acko-design-system-react, v2_migration). Styling: css/components/input-group.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- InputGroup ----
const InputGroup = forwardRef(({
  children,
  prefix,
  suffix,
  size = "md",
  disabled = false,
  error = false,
  className
}, ref) => {
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: clsx("acko-input-group", `acko-input-group-${size}`, error && "acko-input-group-error", disabled && "acko-input-group-disabled", className),
    "aria-disabled": disabled || undefined
  }, prefix ? /*#__PURE__*/React.createElement("div", {
    className: "acko-input-group-prefix"
  }, prefix) : null, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-input-group-inner", `acko-input-group-inner-${size}`)
  }, children), suffix ? /*#__PURE__*/React.createElement("div", {
    className: "acko-input-group-suffix"
  }, suffix) : null);
});
InputGroup.displayName = "InputGroup";
Object.assign(__ds_scope, { InputGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/InputGroup.jsx", error: String((e && e.message) || e) }); }

// components/inputs/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Label
   Ported from @acko/label (acko-design-system-react, v2_migration). Styling: css/components/label.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Label ----
const Label = forwardRef(({
  required = false,
  disabled = false,
  size = "md",
  children,
  className,
  ...rest
}, ref) => {
  return /*#__PURE__*/React.createElement("label", _extends({
    ref: ref,
    className: clsx("acko-label", `acko-label-${size}`, disabled && "acko-label-disabled", className),
    "aria-disabled": disabled || undefined
  }, rest), children, required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-label-required",
    "aria-hidden": "true"
  }, "*") : null);
});
Label.displayName = "Label";
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/Label.jsx", error: String((e && e.message) || e) }); }

// components/inputs/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Textarea
   Ported from @acko/textarea (acko-design-system-react, v2_migration). Styling: css/components/textarea.css via styles.css */
const {
  useState,
  forwardRef,
  useId
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Textarea.types ----

// ---- Textarea.constants ----
/**
 * Figma Textarea `Size` (Umbrella DS 2.0, node 7100:296).
 *
 * | size | field height | padding | text  |
 * |------|--------------|---------|-------|
 * | `sm` | 120px        | 12px    | 14/20 |
 * | `md` | 140px        | 14px    | 16/24 |
 * | `lg` | 160px        | 16px    | 18/26 |
 */
const TEXTAREA_SIZES = ["sm", "md", "lg"];

/** Values used when `size` / `showCount` / `required` are not passed. */
const TEXTAREA_DEFAULTS = {
  size: "md",
  showCount: false,
  required: false
};

// ---- Textarea.classes ----
/**
 * The bordered field. Figma states:
 * Focused = focus + empty (ring) · Active = focus + value (purple label, default border) ·
 * Filled = value, not focused · Error / Error Filled · Disabled.
 */
function getTextareaFieldClassName({
  size,
  focused,
  filled,
  invalid,
  disabled,
  className
}) {
  const live = !invalid && !disabled;
  return clsx("acko-textarea-field", `acko-textarea-${size}`, live && focused && !filled && "acko-textarea-focused", live && !focused && filled && "acko-textarea-filled", invalid && !disabled && "acko-textarea-error", disabled && "acko-textarea-disabled", className);
}
function getTextareaLabelClassName({
  active,
  disabled
}) {
  return clsx("acko-textarea-label", active && "acko-textarea-label-active", disabled && "acko-textarea-label-disabled");
}
function getTextareaHelperClassName({
  invalid,
  success
}) {
  return clsx("acko-textarea-helper", invalid && "acko-textarea-helper-error", success && "acko-textarea-helper-success");
}

// ---- hooks/useTextareaValue ----
/** Focus state plus the current text for controlled or uncontrolled use (drives Filled / Active and the counter). */
function useTextareaValue({
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur
}) {
  const [focused, setFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue == null ? "" : String(defaultValue));
  const isControlled = value != null;
  const text = isControlled ? String(value) : uncontrolledValue;
  const handleChange = event => {
    if (!isControlled) setUncontrolledValue(event.currentTarget.value);
    onChange?.(event);
  };
  const handleFocus = event => {
    setFocused(true);
    onFocus?.(event);
  };
  const handleBlur = event => {
    setFocused(false);
    onBlur?.(event);
  };
  return {
    focused,
    text,
    handleChange,
    handleFocus,
    handleBlur
  };
}

// ---- Textarea ----
/**
 * Multi-line text field with label, helper / error text and an in-field counter.
 *
 * Figma: Umbrella DS 2.0 → Textarea (7100:296) — `Size` SM / MD / LG × `State`
 * Default, Hover, Focused, Active, Filled, Error, Error Filled, Success, Disabled.
 * Hover, Focused, Active and Filled follow the pointer, focus and value; the rest
 * are props.
 *
 * @example
 * <Textarea label="Describe the damage" maxLength={500} showCount />
 * <Textarea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} errorText="Required" />
 */
const Textarea = forwardRef(function Textarea({
  id,
  label,
  required = TEXTAREA_DEFAULTS.required,
  helperText,
  errorText,
  error = false,
  success = false,
  showCount = TEXTAREA_DEFAULTS.showCount,
  size = TEXTAREA_DEFAULTS.size,
  disabled = false,
  maxLength,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  className,
  wrapperClassName,
  textareaClassName,
  "aria-describedby": ariaDescribedBy,
  ...rest
}, ref) {
  const generatedId = useId();
  const textareaId = id ?? `acko-textarea-${generatedId}`;
  const messageId = `${textareaId}-message`;
  const countId = `${textareaId}-count`;
  const {
    focused,
    text,
    handleChange,
    handleFocus,
    handleBlur
  } = useTextareaValue({
    value,
    defaultValue,
    onChange,
    onFocus,
    onBlur
  });
  const filled = text.length > 0;
  const invalid = error || Boolean(errorText);
  const succeeded = success && !invalid;
  const message = invalid && errorText ? errorText : helperText;
  const countText = showCount && maxLength != null ? `${text.length}/${maxLength}` : null;
  const describedBy = [ariaDescribedBy, message ? messageId : null, countText ? countId : null].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-textarea", className)
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: getTextareaLabelClassName({
      active: focused && filled && !invalid && !disabled,
      disabled
    }),
    htmlFor: textareaId
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-textarea-required",
    "aria-hidden": "true"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: getTextareaFieldClassName({
      size,
      focused,
      filled,
      invalid,
      disabled,
      className: wrapperClassName
    })
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    ref: ref,
    id: textareaId,
    className: clsx("acko-textarea-el", textareaClassName),
    value: value,
    defaultValue: defaultValue,
    maxLength: maxLength,
    disabled: disabled,
    required: required,
    "aria-required": required || undefined,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy || undefined,
    onChange: handleChange,
    onFocus: handleFocus,
    onBlur: handleBlur
  }, rest)), countText ? /*#__PURE__*/React.createElement("span", {
    className: "acko-textarea-count",
    id: countId
  }, countText) : null), message ? /*#__PURE__*/React.createElement("p", {
    id: messageId,
    className: getTextareaHelperClassName({
      invalid,
      success: succeeded
    }),
    role: invalid && errorText ? "alert" : undefined
  }, message) : null);
});
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
/* ACKO Design System — Card
   Ported from @acko/card (acko-design-system-react, v2_migration). Styling: css/components/card.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Card ----
const Card = forwardRef(({
  children,
  variant = "primary",
  className,
  style,
  onTap,
  semanticLabel
}, ref) => {
  const rootClass = clsx("acko-card", `acko-card--${variant}`, onTap && "acko-card--tappable", className);
  const handleKeyDown = event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onTap?.();
    }
  };
  if (onTap != null) {
    return /*#__PURE__*/React.createElement("button", {
      ref: ref,
      type: "button",
      className: rootClass,
      style: style,
      "aria-label": semanticLabel,
      onClick: onTap,
      onKeyDown: handleKeyDown
    }, children);
  }
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: rootClass,
    style: style
  }, children);
});
Card.displayName = "Card";
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/IconTile.jsx
try { (() => {
/* ACKO Design System — IconTile
   Ported from @acko/icon-tile (acko-design-system-react, v2_migration). Styling: css/components/icon-tile.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- IconTile ----
// ─── Types ──────────────────────────────────────────────────────────────────

/** Layout variant for the icon tile. */

/** Visual size of the icon tile container. */

// ─── Lock icon ───────────────────────────────────────────────────────────────

const LOCK_SIZE = {
  sm: 22,
  md: 28,
  lg: 34
};
function LockIcon({
  size
}) {
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    className: "acko-icon-tile__lock-icon"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2",
    ry: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  }));
}

// ─── Badge bubble ────────────────────────────────────────────────────────────

function BadgeBubble({
  count
}) {
  if (count === 0) {
    return /*#__PURE__*/React.createElement("span", {
      className: "acko-icon-tile__badge acko-icon-tile__badge--dot",
      "aria-hidden": "true"
    });
  }
  const label = count >= 100 ? "99+" : String(count);
  return /*#__PURE__*/React.createElement("span", {
    className: "acko-icon-tile__badge acko-icon-tile__badge--count",
    "aria-hidden": "true"
  }, label);
}

// ─── Component ──────────────────────────────────────────────────────────────

/**
 * IconTile — tappable shortcut launcher tile.
 *
 * Three variants:
 * - `tile` (default): icon inside a raised rounded container, label below.
 * - `flat`: naked icon, no container frame, label below.
 * - `card`: full-width horizontal card shell, icon left + text right.
 *
 * @example Tile (default)
 * ```tsx
 * <IconTile icon={<ShieldIcon size={28} />} label="Health" onTap={() => {}} />
 * ```
 *
 * @example Card with subtitle
 * ```tsx
 * <IconTile
 *   variant="card"
 *   icon={<UsersIcon size={28} />}
 *   label="My family"
 *   subtitle="3 members"
 *   onTap={() => {}}
 * />
 * ```
 */
const IconTile = forwardRef(({
  icon,
  label,
  subtitle,
  badgeCount,
  variant = "tile",
  size = "md",
  disabled = false,
  locked = false,
  onTap,
  semanticLabel,
  className
}, ref) => {
  const isInactive = disabled || locked;

  // ── Accessible label ───────────────────────────────────────────────────
  const badgeAnnouncement = badgeCount != null && badgeCount > 0 ? `, ${badgeCount} notification${badgeCount === 1 ? "" : "s"}` : badgeCount === 0 ? ", new activity" : "";
  const lockedAnnouncement = locked ? ", locked" : "";
  const ariaLabel = semanticLabel ?? (subtitle != null ? `${label}, ${subtitle}` : label) + badgeAnnouncement + lockedAnnouncement;

  // ── Icon slot content ──────────────────────────────────────────────────
  const iconSlot = locked ? /*#__PURE__*/React.createElement(LockIcon, {
    size: LOCK_SIZE[size]
  }) : /*#__PURE__*/React.createElement("span", {
    className: clsx("acko-icon-tile__icon-slot", disabled && "acko-icon-tile__icon-slot--dim")
  }, icon);

  // ── Inner layout class (shared across all variants) ────────────────────
  const innerClass = clsx("acko-icon-tile", `acko-icon-tile--${variant}`, `acko-icon-tile--${size}`, disabled && "acko-icon-tile--disabled", locked && "acko-icon-tile--locked", variant !== "card" && className);

  // ── Card variant ───────────────────────────────────────────────────────
  // Surface provides the card shell: colorCardBg (default) or
  // colorCardSecondaryBg (secondary/inactive), radiusCardOuter,
  // overflow:hidden, desktop shadowSm, dark-mode border.
  // Safe cast: Surface without onTap always renders <div>; with onTap
  // renders <button>. Both are subtypes of HTMLElement which is our ref type.
  if (variant === "card") {
    return /*#__PURE__*/React.createElement(__ds_scope.Card, {
      ref: ref,
      variant: isInactive ? "muted" : "secondary",
      onTap: !isInactive && onTap != null ? onTap : undefined,
      semanticLabel: ariaLabel,
      className: clsx("acko-icon-tile__card-shell", className)
    }, /*#__PURE__*/React.createElement("div", {
      className: innerClass
    }, /*#__PURE__*/React.createElement("div", {
      className: "acko-icon-tile__icon-area"
    }, iconSlot), /*#__PURE__*/React.createElement("div", {
      className: "acko-icon-tile__text"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-icon-tile__label"
    }, label), subtitle != null && /*#__PURE__*/React.createElement("span", {
      className: "acko-icon-tile__subtitle"
    }, subtitle)), badgeCount != null && /*#__PURE__*/React.createElement(BadgeBubble, {
      count: badgeCount
    })));
  }

  // ── Tile / Flat variants ───────────────────────────────────────────────
  const canTap = !isInactive && onTap != null;
  if (canTap) {
    return /*#__PURE__*/React.createElement("button", {
      ref: ref,
      type: "button",
      className: innerClass,
      "aria-label": ariaLabel,
      onClick: onTap
    }, /*#__PURE__*/React.createElement("div", {
      className: "acko-icon-tile__icon-wrap"
    }, iconSlot, badgeCount != null && /*#__PURE__*/React.createElement(BadgeBubble, {
      count: badgeCount
    })), /*#__PURE__*/React.createElement("span", {
      className: "acko-icon-tile__label"
    }, label), subtitle != null && /*#__PURE__*/React.createElement("span", {
      className: "acko-icon-tile__subtitle"
    }, subtitle));
  }
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: innerClass,
    "aria-label": ariaLabel,
    "aria-disabled": isInactive ? true : undefined,
    role: onTap != null ? "button" : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-icon-tile__icon-wrap"
  }, iconSlot, badgeCount != null && /*#__PURE__*/React.createElement(BadgeBubble, {
    count: badgeCount
  })), /*#__PURE__*/React.createElement("span", {
    className: "acko-icon-tile__label"
  }, label), subtitle != null && /*#__PURE__*/React.createElement("span", {
    className: "acko-icon-tile__subtitle"
  }, subtitle));
});
IconTile.displayName = "IconTile";
Object.assign(__ds_scope, { IconTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/IconTile.jsx", error: String((e && e.message) || e) }); }

// components/layout/ScrollArea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — ScrollArea
   Ported from @acko/scroll-area (acko-design-system-react, v2_migration). Styling: css/components/scroll-area.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- ScrollArea ----
const ScrollArea = forwardRef(({
  children,
  className,
  orientation = "vertical",
  maxHeight,
  maxWidth,
  style,
  ...props
}, ref) => {
  const sizeStyle = {
    ...style,
    ...(maxHeight !== undefined ? {
      maxHeight: normalizeScrollAreaSize(maxHeight)
    } : {}),
    ...(maxWidth !== undefined ? {
      maxWidth: normalizeScrollAreaSize(maxWidth)
    } : {})
  };
  return (
    /*#__PURE__*/
    // UX REVIEW: high parity-risk — verify against Flutter render
    React.createElement("div", _extends({
      ref: ref,
      className: clsx("acko-scroll-area", `acko-scroll-area-${orientation}`, className),
      style: sizeStyle
    }, props), children)
  );
});
ScrollArea.displayName = "ScrollArea";
function normalizeScrollAreaSize(value) {
  return typeof value === "number" ? `${value}px` : value;
}
Object.assign(__ds_scope, { ScrollArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/ScrollArea.jsx", error: String((e && e.message) || e) }); }

// components/layout/Separator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Separator
   Ported from @acko/separator (acko-design-system-react, v2_migration). Styling: css/components/separator.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Separator.types ----

// ---- Separator.constants ----
/** Figma Separator `Orientation` (Umbrella DS 2.0, node 10578:736). */
const SEPARATOR_ORIENTATIONS = ["horizontal", "vertical"];

/** Figma Separator `State`: separator/line or separator/lineStrong. */
const SEPARATOR_VARIANTS = ["default", "strong"];

/** Values used when `orientation` / `variant` / `decorative` are not passed. */
const SEPARATOR_DEFAULTS = {
  orientation: "horizontal",
  variant: "default",
  decorative: true
};

// ---- Separator.classes ----
function getSeparatorClassName(orientation, variant, className) {
  return clsx("acko-separator", `acko-separator-${orientation}`, variant === "strong" && "acko-separator-strong", className);
}

// ---- Separator ----
/**
 * A 1px line between content.
 *
 * Figma: Umbrella DS 2.0 → Separator (10578:736) — `Orientation` Horizontal /
 * Vertical × `State` Default / Strong (`Weight` has one value, Default).
 *
 * @example
 * <Separator />
 * <Separator orientation="vertical" variant="strong" />
 */
const Separator = forwardRef(function Separator({
  orientation = SEPARATOR_DEFAULTS.orientation,
  variant = SEPARATOR_DEFAULTS.variant,
  decorative = SEPARATOR_DEFAULTS.decorative,
  className,
  ...rest
}, ref) {
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: getSeparatorClassName(orientation, variant, className),
    role: decorative ? "none" : "separator",
    "aria-orientation": decorative ? undefined : orientation
  }, rest));
});
Object.assign(__ds_scope, { Separator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Separator.jsx", error: String((e && e.message) || e) }); }

// components/layout/Skeleton.jsx
try { (() => {
/* ACKO Design System — Skeleton
   Ported from @acko/skeleton (acko-design-system-react, v2_migration). Styling: css/components/skeleton.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Skeleton ----
const Skeleton = forwardRef(({
  variant = "text",
  width,
  height,
  lines,
  className,
  animation = "pulse"
}, ref) => {
  const normalizedWidth = normalizeSize(width ?? getDefaultWidth(variant));
  const normalizedHeight = normalizeSize(height ?? getDefaultHeight(variant));
  const skeletonClassName = clsx("acko-skeleton", `acko-skeleton-${variant}`, `acko-skeleton-${animation}`);
  if (lines !== undefined) {
    const lineCount = Math.max(1, Math.floor(lines));
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: clsx("acko-skeleton-lines", className),
      style: {
        width: normalizedWidth
      },
      "aria-hidden": "true"
    }, Array.from({
      length: lineCount
    }, (_, index) => {
      const isLastLine = index === lineCount - 1;
      const style = {
        height: normalizedHeight,
        width: isLastLine ? "75%" : "100%"
      };
      return /*#__PURE__*/React.createElement("div", {
        key: index,
        className: skeletonClassName,
        style: style
      });
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: clsx(skeletonClassName, className),
    style: {
      height: normalizedHeight,
      width: normalizedWidth
    },
    "aria-hidden": "true"
  });
});
Skeleton.displayName = "Skeleton";
function normalizeSize(value) {
  return typeof value === "number" ? `${value}px` : value;
}
function getDefaultWidth(variant) {
  return variant === "circular" ? 40 : "100%";
}
function getDefaultHeight(variant) {
  return variant === "circular" ? 40 : 16;
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/layout/Surface.jsx
try { (() => {
/* ACKO Design System — Surface
   Ported from @acko/surface (acko-design-system-react, v2_migration). Styling: css/components/surface.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Surface ----
const Surface = forwardRef(({
  children,
  variant = "primary",
  padding = "none",
  footer,
  onTap,
  semanticLabel,
  className,
  style
}, ref) => {
  const rootClass = clsx("acko-surface", `acko-surface--${variant === "staticBlack" ? "static-black" : variant === "staticWhite" ? "static-white" : variant === "brandLight" ? "brand-light" : variant}`, `acko-surface--padding-${padding}`, footer != null && "acko-surface--has-footer", onTap && "acko-surface--tappable", className);
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "acko-surface__body"
  }, children), footer != null ? /*#__PURE__*/React.createElement("div", {
    className: "acko-surface__footer"
  }, footer) : null);
  if (onTap != null) {
    const handleKeyDown = event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onTap();
      }
    };
    return /*#__PURE__*/React.createElement("button", {
      ref: ref,
      type: "button",
      className: rootClass,
      style: style,
      "aria-label": semanticLabel,
      onClick: onTap,
      onKeyDown: handleKeyDown
    }, inner);
  }
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: rootClass,
    style: style
  }, inner);
});
Surface.displayName = "Surface";
Object.assign(__ds_scope, { Surface });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Surface.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — BottomNav
   Ported from @acko/bottom-navigation (acko-design-system-react, v2_migration). Styling: css/components/bottom-navigation.css via styles.css */
const {
  forwardRef,
  useRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- BottomNav ----
const BottomNav = forwardRef(({
  items,
  value,
  onChange,
  variant = "default",
  showLabels = true,
  className,
  ...props
}, ref) => {
  // BN-F2: Refs array for ArrowLeft/ArrowRight keyboard cycling between items.
  const itemRefs = useRef([]);
  const handleNavKeyDown = e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const enabledIndices = items.map((item, i) => !item.disabled ? i : -1).filter(i => i !== -1);
    if (enabledIndices.length === 0) return;
    const focused = document.activeElement;
    const currentIdx = itemRefs.current.findIndex(el => el === focused);
    const posInEnabled = enabledIndices.indexOf(currentIdx);
    const nextPos = e.key === "ArrowRight" ? (posInEnabled + 1) % enabledIndices.length : (posInEnabled - 1 + enabledIndices.length) % enabledIndices.length;
    e.preventDefault();
    itemRefs.current[enabledIndices[nextPos]]?.focus();
  };
  const navEl = /*#__PURE__*/React.createElement("nav", _extends({
    ref: ref,
    className: clsx("acko-bottom-nav", `acko-bottom-nav-${variant}`, !showLabels && "acko-bottom-nav-no-labels", className),
    role: "navigation",
    "aria-label": "Main navigation",
    onKeyDown: handleNavKeyDown
  }, props), items.map((item, idx) => {
    const active = item.value === value;
    const disabled = item.disabled ?? false;
    const badgeText = item.badge && item.badge > 0 ? item.badge > 99 ? "99+" : String(item.badge) : null;
    const ariaLabel = badgeText ? `${item.label}, ${item.badge} notification${item.badge === 1 ? "" : "s"}` : item.label;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      ref: el => {
        itemRefs.current[idx] = el;
      },
      type: "button",
      className: clsx("acko-bottom-nav-item", active && "acko-bottom-nav-item--active", disabled && "acko-bottom-nav-item--disabled"),
      role: "tab",
      "aria-selected": active,
      "aria-disabled": disabled,
      "aria-label": ariaLabel,
      tabIndex: active ? 0 : -1,
      disabled: disabled,
      onClick: () => {
        if (!disabled) onChange(item.value);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-bottom-nav-indicator"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-bottom-nav-icon-wrapper"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-bottom-nav-icon",
      "aria-hidden": "true"
    }, item.icon), badgeText ? /*#__PURE__*/React.createElement("span", {
      className: "acko-bottom-nav-badge",
      "aria-hidden": "true"
    }, badgeText) : null), showLabels ? /*#__PURE__*/React.createElement("span", {
      className: "acko-bottom-nav-label"
    }, item.label) : null));
  }));

  // Floating variant: outer div provides margin; Surface.elevated provides shell
  if (variant === "floating") {
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-bottom-nav-floating-outer"
    }, /*#__PURE__*/React.createElement(__ds_scope.Card, {
      variant: "primary"
    }, navEl));
  }
  return navEl;
});
BottomNav.displayName = "BottomNav";
Object.assign(__ds_scope, { BottomNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Navbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Navbar
   Ported from @acko/navbar (acko-design-system-react, v2_migration). Styling: css/components/navbar.css via styles.css */
const {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- icons ----
function ChevronDownIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }));
}
function ChevronRightIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }));
}
function ArrowUpRightIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17L17 7M9 7h8v8"
  }));
}
function ArrowRightIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 5l7 7-7 7"
  }));
}
function MenuIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 7h16M4 12h16M4 17h16"
  }));
}
function CloseIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M6 18L18 6"
  }));
}
function SubCatIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4v8a3 3 0 003 3h9M13 12l3 3-3 3"
  }));
}
function TranslateIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 32 32",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9.3613 22.64C9.42797 24.9333 9.6813 26.3466 10.548 27.3866C10.7746 27.6533 11.0146 27.9066 11.2813 28.12C12.7613 29.3333 14.948 29.3333 19.3346 29.3333C23.7213 29.3333 25.908 29.3333 27.388 28.12C27.6546 27.8933 27.908 27.6533 28.1213 27.3866C29.3346 25.9066 29.3346 23.72 29.3346 19.3333C29.3346 14.9466 29.3346 12.76 28.1213 11.28C27.8946 11.0133 27.6546 10.76 27.388 10.5466C26.348 9.69329 24.948 9.43996 22.668 9.37329M9.3613 22.64C7.06797 22.5733 5.65464 22.32 4.61464 21.4533C4.34797 21.2266 4.09464 20.9866 3.8813 20.72C2.66797 19.24 2.66797 17.0533 2.66797 12.6666C2.66797 8.27996 2.66797 6.09329 3.8813 4.61329C4.10797 4.34663 4.34797 4.09329 4.61464 3.87996C6.09464 2.66663 8.2813 2.66663 12.668 2.66663C17.0546 2.66663 19.2413 2.66663 20.7213 3.87996C20.988 4.10663 21.2413 4.34663 21.4546 4.61329C22.308 5.65329 22.5613 7.06663 22.6413 9.35996H22.668L9.3613 22.64Z",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.61328 13.9067L7.66661 11.3867M7.66661 11.3867L9.77328 6.33337L11.8799 11.3867H7.66661ZM12.9199 13.9067L11.8666 11.3867",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17.0694 19.0401C17.5894 18.5201 18.9094 18.0134 19.6961 18.5201C21.1628 19.4801 20.2294 21.0934 18.6428 21.3467C19.3494 21.3467 20.7494 21.6534 20.7494 22.8934C20.7494 24.8001 18.6428 25.8534 17.0694 25.0667C15.4961 24.2934 15.4961 23.0267 15.4961 22.2534",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M23.4412 20.6533C23.0279 22.2933 21.6679 22.08 20.8945 21.7067",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M23.5898 18.7601V25.3468",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22.2695 18.04C22.9229 18.2267 23.8029 18.4267 24.8962 18.04",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
function AckoBrand() {
  // Mark = solid violet disc with a soft circular cutout creating
  // a crescent / sliced sphere. Matches the ACKO brand mark in the
  // floating navbar reference (Figma 16653:5812).
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 84 22",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("mask", {
    id: "acko-mark-cut"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "22",
    height: "22",
    fill: "white"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "6",
    r: "9",
    fill: "black"
  }))), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "11",
    fill: "currentColor",
    mask: "url(#acko-mark-cut)"
  }), /*#__PURE__*/React.createElement("text", {
    x: "28",
    y: "16",
    fontFamily: "'Euclid Circular B','Segoe UI',sans-serif",
    fontSize: "16",
    fontWeight: "700",
    fill: "var(--textPrimary)",
    letterSpacing: "-0.2"
  }, "ACKO"));
}

// ---- Navbar ----
/* =====================================================
   Public types
   ===================================================== */

/** One category row in the mega-menu left column.
 *  Hovering / focusing it reveals its sub-items in the right column. */

/** Light promo card — white bg, eyebrow, heading, feature list with icons.
 *  Same data shape as NavbarDrawerPromo so the same fixture can feed both. */

/* =====================================================
   Helpers
   ===================================================== */

function deriveInitials(name) {
  return name.trim().split(/\s+/).map(part => part.charAt(0).toUpperCase()).slice(0, 2).join("");
}
function hasPanel(item) {
  return Boolean(item?.panel);
}

/* =====================================================
   Root
   ===================================================== */

const Navbar = forwardRef(function Navbar({
  brand,
  brandHref = "/",
  items,
  actions = [],
  login = null,
  user = null,
  language = null,
  layout = "auto",
  openItemId,
  defaultOpenItemId = null,
  onOpenChange,
  compactCta,
  menuOpen,
  defaultMenuOpen = false,
  onMenuOpenChange,
  drawerPromo,
  className,
  ...rest
}, ref) {
  const reactId = useId();
  const panelIdPrefix = `acko-navbar-panel-${reactId}`;

  /* open-panel — controlled or uncontrolled */
  const isOpenControlled = openItemId !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpenItemId);
  const currentOpen = isOpenControlled ? openItemId ?? null : internalOpen;
  const setOpen = useCallback(next => {
    if (!isOpenControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }, [isOpenControlled, onOpenChange]);

  /* drawer — controlled or uncontrolled */
  const isMenuControlled = menuOpen !== undefined;
  const [internalMenu, setInternalMenu] = useState(defaultMenuOpen);
  const currentMenu = isMenuControlled ? menuOpen ?? false : internalMenu;
  const setMenu = useCallback(next => {
    if (!isMenuControlled) setInternalMenu(next);
    onMenuOpenChange?.(next);
  }, [isMenuControlled, onMenuOpenChange]);

  /* close panel on Escape */
  const containerRef = useRef(null);
  useEffect(() => {
    if (!currentOpen) return;
    const onKey = e => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [currentOpen, setOpen]);

  /* close panel on outside click */
  useEffect(() => {
    if (!currentOpen) return;
    const onClick = e => {
      if (!containerRef.current?.contains(e.target)) setOpen(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [currentOpen, setOpen]);
  const layoutClass = clsx({
    "acko-navbar-layout-auto": layout === "auto",
    "acko-navbar-layout-desktop": layout === "desktop",
    "acko-navbar-layout-tablet": layout === "tablet",
    "acko-navbar-layout-mobile": layout === "mobile"
  });
  const resolvedBrand = brand ?? /*#__PURE__*/React.createElement(AckoBrand, null);
  const brandNode = brandHref === null ? /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-brand"
  }, resolvedBrand) : /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-brand",
    href: brandHref
  }, resolvedBrand);

  /* Action items (right cluster) open as compact inline dropdowns — they do NOT
   * expand the pill. Only left-nav items trigger the full-width panel animation. */
  const isLeftNavOpen = items.some(it => it.id === currentOpen);

  /* Synchronous left-nav panel tracking — keeps content mounted during exit
   * animation so the max-height collapse plays with real content visible. */
  const lastLeftItemIdRef = useRef(items.find(it => it.id === defaultOpenItemId) ? defaultOpenItemId ?? null : null);
  if (currentOpen !== null && isLeftNavOpen) {
    lastLeftItemIdRef.current = currentOpen;
  }
  const leftPanelItemId = isLeftNavOpen ? currentOpen : lastLeftItemIdRef.current;
  const displayedLeftItem = items.find(it => it.id === leftPanelItemId);
  return /*#__PURE__*/React.createElement("nav", _extends({
    ref: ref,
    className: clsx("acko-navbar", layoutClass, className),
    "aria-label": "Primary"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-stage"
  }, /*#__PURE__*/React.createElement("div", {
    ref: containerRef,
    className: "acko-navbar-container",
    "data-open": isLeftNavOpen ? "true" : "false"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-bar"
  }, brandNode, /*#__PURE__*/React.createElement("ul", {
    className: "acko-navbar-list",
    role: "list"
  }, items.map(item => /*#__PURE__*/React.createElement("li", {
    key: item.id,
    className: "acko-navbar-item"
  }, /*#__PURE__*/React.createElement(NavbarTrigger, {
    item: item,
    isOpen: currentOpen === item.id,
    panelId: `${panelIdPrefix}-${item.id}`,
    onToggle: () => setOpen(currentOpen === item.id ? null : item.id)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-cluster"
  }, actions.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    className: "acko-navbar-action-item-wrapper"
  }, /*#__PURE__*/React.createElement(NavbarActionButton, {
    item: item,
    isOpen: currentOpen === item.id,
    panelId: `${panelIdPrefix}-${item.id}`,
    onToggle: () => setOpen(currentOpen === item.id ? null : item.id)
  }), currentOpen === item.id && item.panel ? /*#__PURE__*/React.createElement("div", {
    id: `${panelIdPrefix}-${item.id}`,
    className: "acko-navbar-action-dropdown",
    role: "region",
    "aria-label": item.label
  }, /*#__PURE__*/React.createElement(NavbarPanelView, {
    panel: item.panel
  })) : null)), user ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-avatar-btn",
    "aria-label": `Account, ${user.name}`,
    onClick: user.onClick
  }, user.avatarSrc ? /*#__PURE__*/React.createElement("img", {
    src: user.avatarSrc,
    alt: ""
  }) : /*#__PURE__*/React.createElement("span", null, user.initials ?? deriveInitials(user.name))) : login ? /*#__PURE__*/React.createElement(NavbarLoginButton, {
    login: login
  }) : null, language ? /*#__PURE__*/React.createElement(NavbarLanguageSwitcher, {
    language: language
  }) : null)), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-panel-wrapper",
    "aria-hidden": !isLeftNavOpen
  }, displayedLeftItem?.panel ? /*#__PURE__*/React.createElement("div", {
    id: `${panelIdPrefix}-${displayedLeftItem.id}`,
    className: "acko-navbar-panel",
    role: "region",
    "aria-label": displayedLeftItem.label
  }, /*#__PURE__*/React.createElement(NavbarPanelView, {
    panel: displayedLeftItem.panel
  })) : null))), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-tablet"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-tablet-bar"
  }, brandNode, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-cluster"
  }, actions.map(item => /*#__PURE__*/React.createElement(NavbarActionButton, {
    key: item.id,
    item: item,
    isOpen: false,
    panelId: `${panelIdPrefix}-tablet-${item.id}`,
    onToggle: () => setMenu(true)
  })), user ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-avatar-btn",
    "aria-label": `Account, ${user.name}`,
    onClick: user.onClick
  }, user.avatarSrc ? /*#__PURE__*/React.createElement("img", {
    src: user.avatarSrc,
    alt: ""
  }) : /*#__PURE__*/React.createElement("span", null, user.initials ?? deriveInitials(user.name))) : login ? /*#__PURE__*/React.createElement(NavbarLoginButton, {
    login: login
  }) : null, language ? /*#__PURE__*/React.createElement(NavbarLanguageSwitcher, {
    language: language
  }) : null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-menu-trigger",
    "aria-label": currentMenu ? "Close menu" : "Open menu",
    "aria-expanded": currentMenu,
    onClick: () => setMenu(!currentMenu)
  }, currentMenu ? /*#__PURE__*/React.createElement(CloseIcon, null) : /*#__PURE__*/React.createElement(MenuIcon, null))))), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-compact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-compact-bar"
  }, brandNode, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-cluster"
  }, compactCta ? /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-compact-cta",
    href: compactCta.href ?? "#",
    rel: compactCta.external ? "noreferrer noopener" : undefined,
    target: compactCta.external ? "_blank" : undefined
  }, /*#__PURE__*/React.createElement("span", null, compactCta.label), compactCta.external ? /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-compact-cta-arrow"
  }, /*#__PURE__*/React.createElement(ArrowUpRightIcon, null)) : null) : null, user ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-avatar-btn",
    "aria-label": `Account, ${user.name}`,
    onClick: user.onClick
  }, user.avatarSrc ? /*#__PURE__*/React.createElement("img", {
    src: user.avatarSrc,
    alt: ""
  }) : /*#__PURE__*/React.createElement("span", null, user.initials ?? deriveInitials(user.name))) : null, language ? /*#__PURE__*/React.createElement(NavbarLanguageSwitcher, {
    language: language
  }) : null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-menu-trigger",
    "aria-label": currentMenu ? "Close menu" : "Open menu",
    "aria-expanded": currentMenu,
    onClick: () => setMenu(!currentMenu)
  }, currentMenu ? /*#__PURE__*/React.createElement(CloseIcon, null) : /*#__PURE__*/React.createElement(MenuIcon, null))))), currentMenu ? /*#__PURE__*/React.createElement(NavbarDrawer, {
    brand: resolvedBrand,
    items: items,
    actions: actions,
    login: login,
    user: user,
    drawerPromo: drawerPromo,
    onClose: () => setMenu(false)
  }) : null);
});

/* =====================================================
   Desktop nav-link trigger
   ===================================================== */

function NavbarTrigger({
  item,
  isOpen,
  panelId,
  onToggle
}) {
  if (hasPanel(item)) {
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "acko-navbar-link",
      "aria-haspopup": "true",
      "aria-expanded": isOpen,
      "aria-controls": panelId,
      onClick: onToggle
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-link-label"
    }, item.label), /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-link-chev",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(ChevronDownIcon, null)));
  }
  return /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-link",
    href: item.href ?? "#",
    rel: item.external ? "noreferrer noopener" : undefined,
    target: item.external ? "_blank" : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-link-label"
  }, item.label), item.external ? /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-link-chev",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ArrowUpRightIcon, null)) : null);
}

/* =====================================================
   Right-cluster action button (outlined pill)
   ===================================================== */

function NavbarActionButton({
  item,
  isOpen,
  panelId,
  onToggle
}) {
  /* Ghost treatment — plain text + chevron, matches left-nav link style */
  if (item.ghost) {
    if (hasPanel(item)) {
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "acko-navbar-link",
        "aria-haspopup": "true",
        "aria-expanded": isOpen,
        "aria-controls": panelId,
        onClick: onToggle
      }, /*#__PURE__*/React.createElement("span", {
        className: "acko-navbar-link-label"
      }, item.label), /*#__PURE__*/React.createElement("span", {
        className: "acko-navbar-link-chev",
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement(ChevronDownIcon, null)));
    }
    return /*#__PURE__*/React.createElement("a", {
      className: "acko-navbar-link",
      href: item.href ?? "#",
      rel: item.external ? "noreferrer noopener" : undefined,
      target: item.external ? "_blank" : undefined
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-link-label"
    }, item.label));
  }

  /* Default — outlined secondary button */
  if (hasPanel(item)) {
    return /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "secondary",
      size: "sm",
      iconRight: /*#__PURE__*/React.createElement(ChevronDownIcon, null),
      "aria-haspopup": "true",
      "aria-expanded": isOpen,
      "aria-controls": panelId,
      className: clsx("acko-navbar-action-btn", isOpen && "acko-navbar-action-btn-open"),
      onClick: onToggle
    }, item.label);
  }
  return /*#__PURE__*/React.createElement("a", {
    className: "acko-button acko-button-secondary acko-button-sm acko-navbar-action-btn",
    href: item.href ?? "#",
    rel: item.external ? "noreferrer noopener" : undefined,
    target: item.external ? "_blank" : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-button-content"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-button-label"
  }, item.label)));
}

/* =====================================================
   Language switcher
   ===================================================== */

function NavbarLanguageSwitcher({
  language
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-language-btn",
    "aria-label": language.ariaLabel ?? "Select language",
    "aria-haspopup": "true",
    onClick: language.onClick
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-language-icon",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(TranslateIcon, null)), /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-language-chev",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChevronDownIcon, null)));
}

/* =====================================================
   Login button
   ===================================================== */

function NavbarLoginButton({
  login
}) {
  if (login.href) {
    return /*#__PURE__*/React.createElement("a", {
      className: "acko-button acko-button-primary acko-button-sm",
      href: login.href,
      onClick: login.onClick
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-button-content"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-button-label"
    }, login.label)));
  }
  return /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    onClick: login.onClick
  }, login.label);
}

/* =====================================================
   Panel view — dispatches to the correct layout
   ===================================================== */

function NavbarPanelView({
  panel
}) {
  const kind = panel.kind ?? (panel.megaGroups ? "mega" : panel.cards ? "cards" : "list");
  if (kind === "mega" && panel.megaGroups) {
    return /*#__PURE__*/React.createElement(MegaPanel, {
      groups: panel.megaGroups,
      featured: panel.featured,
      promo: panel.promo
    });
  }
  if (kind === "cards" && panel.cards) {
    const hasFeatured = Boolean(panel.featured);
    const columns = hasFeatured ? 3 : 4;
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-panel-cards",
      "data-columns": columns,
      "data-with-featured": hasFeatured ? "true" : "false"
    }, panel.cards.map(card => /*#__PURE__*/React.createElement("a", {
      key: card.id,
      className: "acko-navbar-card",
      href: card.href ?? "#"
    }, card.art ? /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-card-art"
    }, card.art) : null, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-card-label"
    }, card.label), /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-card-chev",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(ChevronRightIcon, null)))), panel.featured ? /*#__PURE__*/React.createElement(FeaturedCard, {
      featured: panel.featured
    }) : null);
  }
  if (kind === "list" && panel.groups) {
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-panel-list",
      "data-with-featured": panel.featured ? "true" : "false"
    }, /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-panel-groups"
    }, panel.groups.map(group => /*#__PURE__*/React.createElement("div", {
      key: group.id,
      className: "acko-navbar-panel-group"
    }, group.label ? /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-panel-group-title"
    }, group.label) : null, /*#__PURE__*/React.createElement("ul", {
      className: "acko-navbar-panel-group-list",
      role: "list"
    }, group.items.map(it => /*#__PURE__*/React.createElement("li", {
      key: it.id
    }, /*#__PURE__*/React.createElement("a", {
      className: "acko-navbar-panel-group-link",
      href: it.href ?? "#"
    }, it.icon ? /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-panel-group-link-icon",
      "aria-hidden": "true"
    }, it.icon) : null, /*#__PURE__*/React.createElement("span", null, it.label), /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-panel-group-link-chev",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(ChevronRightIcon, null))))))))), panel.featured ? /*#__PURE__*/React.createElement(FeaturedCard, {
      featured: panel.featured
    }) : null);
  }
  return null;
}

/* =====================================================
   Mega panel — two-column hover-to-reveal
   ===================================================== */

function MegaPanel({
  groups,
  featured,
  promo
}) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const activeGroup = groups.find(g => g.id === activeId);
  const hasRight = Boolean(promo ?? featured);
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-mega",
    "data-with-featured": hasRight ? "true" : "false"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "acko-navbar-mega-categories",
    role: "list"
  }, groups.map(group => {
    const isActive = group.id === activeId;
    const Tag = group.href ? "a" : "button";
    const extraProps = group.href ? {
      href: group.href
    } : {
      type: "button"
    };
    return /*#__PURE__*/React.createElement("li", {
      key: group.id
    }, /*#__PURE__*/React.createElement(Tag, _extends({}, extraProps, {
      className: "acko-navbar-mega-cat",
      "data-active": isActive ? "true" : "false",
      onMouseEnter: () => setActiveId(group.id),
      onFocus: () => setActiveId(group.id),
      "aria-current": isActive ? "true" : undefined
    }), group.icon ? /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-mega-cat-icon",
      "aria-hidden": "true"
    }, group.icon) : null, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-mega-cat-label"
    }, group.label), /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-mega-cat-chev",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(ChevronRightIcon, null))));
  })), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-mega-subitems",
    "aria-live": "polite"
  }, activeGroup?.href ? /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-mega-sublink-header",
    href: activeGroup.href
  }, /*#__PURE__*/React.createElement("span", null, activeGroup.label), /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-mega-sublink-chev",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChevronRightIcon, null))) : /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-mega-sublink-header acko-navbar-mega-sublink-header--text"
  }, activeGroup?.label), activeGroup?.items?.map(it => /*#__PURE__*/React.createElement("a", {
    key: it.id,
    className: "acko-navbar-mega-sublink",
    href: it.href ?? "#"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-mega-sublink-label"
  }, it.label), /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-mega-sublink-chev",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChevronRightIcon, null))))), promo ? /*#__PURE__*/React.createElement(PromoCard, {
    promo: promo
  }) : featured ? /*#__PURE__*/React.createElement(FeaturedCard, {
    featured: featured
  }) : null);
}

/* =====================================================
   Shared featured dark card
   ===================================================== */

function FeaturedCard({
  featured
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-featured",
    href: featured.href
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-featured-title"
  }, featured.title), /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-featured-cta"
  }, featured.cta, /*#__PURE__*/React.createElement(ArrowRightIcon, null)), featured.media ? /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-featured-media",
    "aria-hidden": "true"
  }, featured.media) : null);
}

/* =====================================================
   Light promo card — "Why ACKO?" style
   ===================================================== */

function PromoCard({
  promo
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-promo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-promo-top"
  }, promo.eyebrow ? /*#__PURE__*/React.createElement("p", {
    className: "acko-navbar-promo-eyebrow"
  }, promo.eyebrow) : null, /*#__PURE__*/React.createElement("p", {
    className: "acko-navbar-promo-title"
  }, promo.title)), /*#__PURE__*/React.createElement("ul", {
    className: "acko-navbar-promo-items",
    role: "list"
  }, promo.items.map(item => /*#__PURE__*/React.createElement("li", {
    key: item.id,
    className: "acko-navbar-promo-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-promo-item-icon",
    "aria-hidden": "true"
  }, item.icon), /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-promo-item-text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-promo-item-title"
  }, item.title), item.description ? /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-promo-item-desc"
  }, item.description) : null)))));
}

/* =====================================================
   Full-screen drawer (tablet + mobile)
   ===================================================== */

function NavbarDrawer({
  brand,
  items,
  actions,
  login,
  user,
  drawerPromo,
  onClose
}) {
  const [expanded, setExpanded] = useState(null);
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const allItems = [...items, ...actions];
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Primary navigation"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-brand"
  }, brand), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-drawer-close",
    "aria-label": "Close menu",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(CloseIcon, null))), user ? /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-identity-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-identity-avatar"
  }, user.avatarSrc ? /*#__PURE__*/React.createElement("img", {
    src: user.avatarSrc,
    alt: ""
  }) : user.initials ?? deriveInitials(user.name)), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-identity-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-identity-name"
  }, user.name), user.meta ? /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-identity-meta"
  }, user.meta) : null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-identity-action",
    onClick: user.onClick
  }, "View")) : null, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-body"
  }, allItems.map(item => {
    const isExpanded = expanded === item.id;
    if (hasPanel(item)) {
      return /*#__PURE__*/React.createElement("div", {
        key: item.id
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "acko-navbar-drawer-item",
        "aria-expanded": isExpanded,
        onClick: () => setExpanded(isExpanded ? null : item.id)
      }, /*#__PURE__*/React.createElement("span", null, item.label), /*#__PURE__*/React.createElement("span", {
        className: "acko-navbar-drawer-item-icon",
        "data-kind": "chev",
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement(ChevronDownIcon, null))), isExpanded ? /*#__PURE__*/React.createElement(DrawerSubPanel, {
        panel: item.panel
      }) : null);
    }
    return /*#__PURE__*/React.createElement("a", {
      key: item.id,
      className: "acko-navbar-drawer-item",
      href: item.href ?? "#",
      rel: item.external ? "noreferrer noopener" : undefined,
      target: item.external ? "_blank" : undefined
    }, /*#__PURE__*/React.createElement("span", null, item.label), item.external ? /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-drawer-item-icon",
      "data-kind": "external",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(ArrowUpRightIcon, null)) : null);
  }), !user && drawerPromo ? /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo-eyebrow"
  }, drawerPromo.eyebrow), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo-title"
  }, drawerPromo.title), /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo-items"
  }, drawerPromo.items.map(promo => /*#__PURE__*/React.createElement("div", {
    key: promo.id,
    className: "acko-navbar-drawer-promo-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-navbar-drawer-promo-icon",
    "aria-hidden": "true"
  }, promo.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo-item-title"
  }, promo.title), promo.description ? /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-promo-item-desc"
  }, promo.description) : null))))) : null), login || user ? /*#__PURE__*/React.createElement("div", {
    className: "acko-navbar-drawer-footer"
  }, user ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-drawer-footer-btn",
    onClick: user.onClick
  }, "Logout") : login ? login.href ? /*#__PURE__*/React.createElement("a", {
    className: "acko-navbar-drawer-footer-btn",
    href: login.href,
    onClick: login.onClick
  }, login.label) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-navbar-drawer-footer-btn",
    onClick: login.onClick
  }, login.label) : null) : null);
}

/* =====================================================
   Drawer accordion sub-panel
   ===================================================== */

function DrawerSubPanel({
  panel
}) {
  /* Mega groups flatten to a simple link list in the drawer */
  if (panel.megaGroups && panel.megaGroups.length > 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-drawer-sub"
    }, panel.megaGroups.map(g => /*#__PURE__*/React.createElement("div", {
      key: g.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-drawer-sub-group"
    }, g.label), g.items?.map(it => /*#__PURE__*/React.createElement("a", {
      key: it.id,
      className: "acko-navbar-drawer-sub-link",
      href: it.href ?? "#"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-drawer-sub-link-icon",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(SubCatIcon, null)), /*#__PURE__*/React.createElement("span", null, it.label))))));
  }
  if (panel.groups && panel.groups.length > 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-drawer-sub"
    }, panel.groups.map(g => /*#__PURE__*/React.createElement("div", {
      key: g.id
    }, g.label ? /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-drawer-sub-group"
    }, g.label) : null, g.items.map(it => /*#__PURE__*/React.createElement("a", {
      key: it.id,
      className: "acko-navbar-drawer-sub-link",
      href: it.href ?? "#"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-drawer-sub-link-icon",
      "aria-hidden": "true"
    }, it.icon ?? /*#__PURE__*/React.createElement(SubCatIcon, null)), /*#__PURE__*/React.createElement("span", null, it.label))))));
  }
  if (panel.cards && panel.cards.length > 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "acko-navbar-drawer-sub"
    }, panel.cards.map(c => /*#__PURE__*/React.createElement("a", {
      key: c.id,
      className: "acko-navbar-drawer-sub-link",
      href: c.href ?? "#"
    }, /*#__PURE__*/React.createElement("span", {
      className: "acko-navbar-drawer-sub-link-icon",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement(SubCatIcon, null)), /*#__PURE__*/React.createElement("span", null, c.label))));
  }
  return null;
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Navbar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavigationWizard.jsx
try { (() => {
/* ACKO Design System — NavigationWizard
   Ported from @acko/navigation-wizard (acko-design-system-react, v2_migration). Styling: css/components/navigation-wizard.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- NavigationWizard ----
/**
 * @deprecated Use `Step` from `@acko/steps` instead.
 *
 * Migration guide (NavigationWizard → Steps):
 * - variant="horizontal" → `<Steps variant="numbered" orientation="horizontal" collapseOnMobile={false} />`
 * - variant="vertical"   → `<Steps variant="numbered" orientation="vertical" />`
 * - variant="compact"    → `<Steps variant="numbered" orientation="horizontal" collapseOnMobile={true} />`
 * - WizardStep.status="current" → Step.status="active"
 *
 * See specs/components/navigation-wizard/changelog.md for full details.
 */

/**
 * @deprecated Use `Steps` from `@acko/steps` instead.
 * See `WizardStep` migration notes above.
 */

/**
 * @deprecated Use `Steps` from `@acko/steps` instead.
 *
 * Migration guide:
 * - variant="horizontal" → `<Steps variant="numbered" orientation="horizontal" collapseOnMobile={false} />`
 * - variant="vertical"   → `<Steps variant="numbered" orientation="vertical" />`
 * - variant="compact"    → `<Steps variant="numbered" orientation="horizontal" collapseOnMobile={true} />`
 */
const NavigationWizard = forwardRef(({
  steps,
  currentStep,
  variant = "horizontal",
  onStepClick,
  className
}, ref) => {
  const statuses = steps.map((step, index) => resolveStepStatus(step, index, currentStep));
  const currentIndex = getCurrentIndex(statuses, currentStep, steps.length);

  // UX REVIEW: high parity-risk — verify against Flutter render.
  return /*#__PURE__*/React.createElement("nav", {
    ref: ref,
    className: clsx("acko-wizard", variant === "vertical" && "acko-wizard-vertical", variant === "compact" && "acko-wizard-compact", variant === "horizontal" && "acko-wizard-horizontal", className),
    "aria-label": "Progress"
  }, variant === "compact" ? /*#__PURE__*/React.createElement(CompactWizard, {
    steps: steps,
    statuses: statuses,
    currentIndex: currentIndex,
    onStepClick: onStepClick
  }) : /*#__PURE__*/React.createElement("ol", {
    className: clsx("acko-wizard-list", variant === "vertical" ? "acko-wizard-list-vertical" : "acko-wizard-list-horizontal")
  }, steps.map((step, index) => {
    const status = statuses[index];
    const showConnector = index < steps.length - 1;
    const connectorCompleted = status === "completed";
    const clickable = isStepClickable(status, onStepClick);
    return variant === "vertical" ? /*#__PURE__*/React.createElement("li", {
      key: `${step.label}-${index}`,
      className: "acko-wizard-step acko-wizard-step-vertical",
      "aria-current": status === "current" ? "step" : undefined
    }, /*#__PURE__*/React.createElement("div", {
      className: "acko-wizard-step-left"
    }, /*#__PURE__*/React.createElement(StepMarker, {
      step: step,
      index: index,
      status: status,
      clickable: clickable,
      onStepClick: onStepClick
    }), showConnector ? /*#__PURE__*/React.createElement("span", {
      className: clsx("acko-wizard-vertical-connector", connectorCompleted ? "acko-wizard-connector-completed" : "acko-wizard-connector-default"),
      "aria-hidden": "true"
    }) : null), /*#__PURE__*/React.createElement("div", {
      className: "acko-wizard-step-content"
    }, /*#__PURE__*/React.createElement(StepLabel, {
      step: step,
      status: status,
      vertical: true
    }))) : /*#__PURE__*/React.createElement("li", {
      key: `${step.label}-${index}`,
      className: "acko-wizard-step",
      "aria-current": status === "current" ? "step" : undefined
    }, /*#__PURE__*/React.createElement("div", {
      className: clsx("acko-wizard-step-body", clickable && "acko-wizard-step-body-clickable")
    }, /*#__PURE__*/React.createElement(StepMarker, {
      step: step,
      index: index,
      status: status,
      clickable: clickable,
      onStepClick: onStepClick
    }), /*#__PURE__*/React.createElement(StepLabel, {
      step: step,
      status: status
    })), showConnector ? /*#__PURE__*/React.createElement("span", {
      className: clsx("acko-wizard-connector", connectorCompleted ? "acko-wizard-connector-completed" : "acko-wizard-connector-default"),
      "aria-hidden": "true"
    }) : null);
  })));
});
NavigationWizard.displayName = "NavigationWizard";
function CompactWizard({
  steps,
  statuses,
  currentIndex,
  onStepClick
}) {
  const currentStep = steps[currentIndex];
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-wizard-compact-inner"
  }, /*#__PURE__*/React.createElement("ol", {
    className: "acko-wizard-compact-dots"
  }, steps.map((step, index) => {
    const status = statuses[index];
    const clickable = isStepClickable(status, onStepClick);
    return /*#__PURE__*/React.createElement("li", {
      key: `${step.label}-${index}`,
      className: "acko-wizard-compact-step",
      "aria-current": status === "current" ? "step" : undefined
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: clsx("acko-wizard-compact-dot", `acko-wizard-compact-dot-${status}`),
      "aria-label": `Step ${index + 1}: ${step.label}`,
      disabled: !clickable,
      onClick: () => {
        if (clickable) {
          onStepClick?.(index);
        }
      }
    }));
  })), currentStep ? /*#__PURE__*/React.createElement("span", {
    className: "acko-wizard-compact-label"
  }, currentStep.label) : null, /*#__PURE__*/React.createElement("span", {
    className: "acko-wizard-compact-count"
  }, Math.min(currentIndex + 1, steps.length), " of ", steps.length));
}
function StepMarker({
  step,
  index,
  status,
  clickable,
  onStepClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: clsx("acko-wizard-circle", `acko-wizard-circle-${status}`),
    "aria-label": `Step ${index + 1}: ${step.label}`,
    disabled: !clickable,
    onClick: () => {
      if (clickable) {
        onStepClick?.(index);
      }
    }
  }, /*#__PURE__*/React.createElement(StepMarkerContent, {
    status: status,
    index: index
  }));
}
function StepMarkerContent({
  status,
  index
}) {
  if (status === "completed") {
    return /*#__PURE__*/React.createElement(CheckIcon, null);
  }
  if (status === "error") {
    return /*#__PURE__*/React.createElement(AlertIcon, null);
  }
  return index + 1;
}
function StepLabel({
  step,
  status,
  vertical = false
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: clsx(vertical ? "acko-wizard-vertical-label-block" : "acko-wizard-label-block")
  }, /*#__PURE__*/React.createElement("span", {
    className: clsx(vertical ? "acko-wizard-vertical-label" : "acko-wizard-label", `acko-wizard-label-${status}`)
  }, step.label), step.description ? /*#__PURE__*/React.createElement("span", {
    className: vertical ? "acko-wizard-vertical-description" : "acko-wizard-description"
  }, step.description) : null);
}
function resolveStepStatus(step, index, currentStep) {
  if (step.status) {
    return step.status;
  }
  if (index < currentStep) {
    return "completed";
  }
  if (index === currentStep) {
    return "current";
  }
  return "upcoming";
}
function getCurrentIndex(statuses, currentStep, stepCount) {
  const explicitCurrent = statuses.findIndex(status => status === "current");
  if (explicitCurrent >= 0) {
    return explicitCurrent;
  }
  if (stepCount === 0) {
    return 0;
  }
  return Math.max(0, Math.min(currentStep, stepCount - 1));
}
function isStepClickable(status, onStepClick) {
  return Boolean(onStepClick) && (status === "completed" || status === "current");
}
function CheckIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-wizard-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m3.5 8 3 3 6-6"
  }));
}
function AlertIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-wizard-icon acko-wizard-icon-alert",
    viewBox: "0 0 14 14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 2.2v5.1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 10.8h.01"
  }));
}
Object.assign(__ds_scope, { NavigationWizard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavigationWizard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
/* ACKO Design System — Pagination
   Ported from @acko/pagination (acko-design-system-react, v2_migration). Styling: css/components/pagination.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Pagination ----
const range = (start, end) => {
  const items = [];
  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }
  return items;
};
const clampPage = (page, totalPages) => {
  return Math.min(Math.max(Math.trunc(page) || 1, 1), totalPages);
};
const getVisiblePageRange = (totalPages, currentPage, maxVisible) => {
  // Show all pages when they fit within the cap.
  if (totalPages <= maxVisible) {
    return range(1, totalPages);
  }

  // Always anchor first + last; fill innerCount slots around currentPage.
  const innerCount = Math.max(maxVisible - 2, 0);
  const leftOffset = Math.floor((innerCount - 1) / 2);
  let windowStart = Math.max(2, currentPage - leftOffset);
  let windowEnd = windowStart + innerCount - 1;

  // Clamp window so it doesn't overflow the inner page space.
  if (windowEnd >= totalPages) {
    windowEnd = totalPages - 1;
    windowStart = Math.max(2, windowEnd - innerCount + 1);
  }
  const items = [1];
  if (windowStart > 2) items.push("ellipsis-start");
  items.push(...range(windowStart, windowEnd));
  if (windowEnd < totalPages - 1) items.push("ellipsis-end");
  items.push(totalPages);
  return items;
};
const ArrowLeftIcon = () => /*#__PURE__*/React.createElement("svg", {
  className: "acko-pagination-icon",
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  "aria-hidden": "true",
  focusable: "false"
}, /*#__PURE__*/React.createElement("path", {
  d: "M12.5 15L7.5 10L12.5 5",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const ArrowRightIcon = () => /*#__PURE__*/React.createElement("svg", {
  className: "acko-pagination-icon",
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  "aria-hidden": "true",
  focusable: "false"
}, /*#__PURE__*/React.createElement("path", {
  d: "M7.5 5L12.5 10L7.5 15",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const Pagination = forwardRef(({
  totalPages,
  currentPage,
  onPageChange,
  variant = "numbered",
  maxVisible = 4,
  showInfo = false,
  className
}, ref) => {
  const pageCount = Math.max(Math.trunc(totalPages) || 1, 1);
  const page = clampPage(currentPage, pageCount);
  const safeMaxVisible = Math.max(Math.trunc(maxVisible) || 2, 2);
  const isFirstPage = page <= 1;
  const isLastPage = page >= pageCount;
  const changePage = nextPage => {
    const safeNextPage = clampPage(nextPage, pageCount);
    if (safeNextPage === page) {
      return;
    }
    onPageChange(safeNextPage);
  };
  const renderPrevious = () => /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-pagination-nav",
    "aria-label": "Previous page",
    "aria-disabled": isFirstPage,
    disabled: isFirstPage,
    onClick: () => changePage(page - 1)
  }, /*#__PURE__*/React.createElement(ArrowLeftIcon, null));
  const renderNext = () => /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-pagination-nav",
    "aria-label": "Next page",
    "aria-disabled": isLastPage,
    disabled: isLastPage,
    onClick: () => changePage(page + 1)
  }, /*#__PURE__*/React.createElement(ArrowRightIcon, null));
  if (variant === "load-more") {
    return /*#__PURE__*/React.createElement("nav", {
      ref: ref,
      className: clsx("acko-pagination", className),
      "aria-label": "Pagination"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "acko-pagination-load-more",
      "aria-disabled": isLastPage,
      disabled: isLastPage,
      onClick: () => changePage(page + 1)
    }, "Load more"));
  }
  if (variant === "simple" || variant === "compact") {
    return /*#__PURE__*/React.createElement("nav", {
      ref: ref,
      className: clsx("acko-pagination", `acko-pagination-${variant}`, className),
      "aria-label": "Pagination"
    }, renderPrevious(), /*#__PURE__*/React.createElement("span", {
      className: "acko-pagination-info"
    }, variant === "compact" ? `${page} / ${pageCount}` : `Page ${page} of ${pageCount}`), renderNext());
  }
  return /*#__PURE__*/React.createElement("nav", {
    ref: ref,
    className: clsx("acko-pagination", className),
    "aria-label": "Pagination"
  }, renderPrevious(), getVisiblePageRange(pageCount, page, safeMaxVisible).map(item => {
    if (typeof item !== "number") {
      return /*#__PURE__*/React.createElement("span", {
        key: item,
        className: "acko-pagination-ellipsis",
        "aria-hidden": "true"
      }, "...");
    }
    const isCurrent = item === page;
    return /*#__PURE__*/React.createElement("button", {
      key: item,
      type: "button",
      className: clsx("acko-pagination-btn", isCurrent && "acko-pagination-btn-current"),
      "aria-label": `Page ${item}`,
      "aria-current": isCurrent ? "page" : undefined,
      onClick: () => changePage(item)
    }, item);
  }), renderNext(), showInfo ? /*#__PURE__*/React.createElement("span", {
    className: "acko-pagination-info"
  }, `Page ${page} of ${pageCount}`) : null);
});
Pagination.displayName = "Pagination";
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Steps.jsx
try { (() => {
/* ACKO Design System — Steps
   Ported from @acko/steps (acko-design-system-react, v2_migration). Styling: css/components/steps.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Steps ----
// ─── Public Types ────────────────────────────────────────────────────────────

// ─── Status Resolution ───────────────────────────────────────────────────────

function resolveStatus(step, index, currentStep) {
  if (step.disabled) return "upcoming"; // disabled renders as upcoming visually
  if (step.status) return step.status;
  if (index < currentStep) return "completed";
  if (index === currentStep) return "active";
  return "upcoming";
}
function isClickable(step, status, onStepClick) {
  return Boolean(onStepClick) && !step.disabled && (status === "completed" || status === "active");
}

// ─── Icon helpers ────────────────────────────────────────────────────────────

function CheckIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-steps-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m3.5 8 3 3 6-6"
  }));
}
function AlertIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-steps-icon acko-steps-icon-alert",
    viewBox: "0 0 14 14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 2.2v5.1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 10.8h.01"
  }));
}
function MarkerContent({
  step,
  index,
  status,
  variant
}) {
  if (status === "completed") return /*#__PURE__*/React.createElement(CheckIcon, null);
  if (status === "error") return /*#__PURE__*/React.createElement(AlertIcon, null);
  if (variant === "icon" && step.icon) return step.icon;
  return index + 1;
}

// ─── Connector ───────────────────────────────────────────────────────────────

function Connector({
  vertical,
  connectorStyle,
  completed
}) {
  if (connectorStyle === "none") return null;
  const colorClass = completed ? "acko-steps-connector-completed" : "acko-steps-connector-upcoming";
  const styleClass = connectorStyle === "dashed" ? "acko-steps-connector-dashed" : "acko-steps-connector-solid";
  return /*#__PURE__*/React.createElement("span", {
    className: clsx(vertical ? "acko-steps-connector-vertical" : "acko-steps-connector-horizontal", styleClass, colorClass),
    "aria-hidden": "true"
  });
}

// ─── Label Block ─────────────────────────────────────────────────────────────

function LabelBlock({
  step,
  status,
  vertical
}) {
  if (!step.label && !step.description) return null;
  return /*#__PURE__*/React.createElement("span", {
    className: clsx("acko-steps-label-block", vertical ? "acko-steps-label-block-vertical" : "acko-steps-label-block-horizontal")
  }, step.label ? /*#__PURE__*/React.createElement("span", {
    className: clsx("acko-steps-label", `acko-steps-label-${status}`)
  }, step.label) : null, step.description ? /*#__PURE__*/React.createElement("span", {
    className: "acko-steps-description"
  }, step.description) : null);
}

// ─── Standard Step (numbered / icon / dot) — Horizontal ──────────────────────

function HorizontalStep({
  step,
  index,
  total,
  status,
  variant,
  labelPlacement,
  connectorStyle,
  clickable,
  onStepClick,
  isCurrent
}) {
  const showConnector = index < total - 1;
  const connectorCompleted = status === "completed";
  const marker = variant === "dot" ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: clsx("acko-steps-dot-marker", `acko-steps-dot-marker-${status}`),
    "aria-label": `Step ${index + 1} of ${total}: ${step.label ?? ""}, ${status}`,
    disabled: !clickable,
    onClick: () => clickable && onStepClick?.(index)
  }) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: clsx("acko-steps-marker", `acko-steps-marker-${status}`),
    "aria-label": `Step ${index + 1} of ${total}: ${step.label ?? ""}, ${status}`,
    disabled: !clickable,
    onClick: () => clickable && onStepClick?.(index)
  }, /*#__PURE__*/React.createElement(MarkerContent, {
    step: step,
    index: index,
    status: status,
    variant: variant
  }));
  const label = labelPlacement !== "none" ? /*#__PURE__*/React.createElement(LabelBlock, {
    step: step,
    status: status,
    vertical: false
  }) : null;
  return /*#__PURE__*/React.createElement("li", {
    className: "acko-steps-step",
    "aria-current": isCurrent ? "step" : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-steps-step-body", labelPlacement === "top" ? "acko-steps-step-body-top" : "acko-steps-step-body-bottom")
  }, labelPlacement === "top" ? label : null, marker, labelPlacement !== "top" ? label : null), showConnector ? /*#__PURE__*/React.createElement(Connector, {
    vertical: false,
    connectorStyle: connectorStyle,
    completed: connectorCompleted
  }) : null);
}

// ─── Standard Step — Vertical ────────────────────────────────────────────────

function VerticalStep({
  step,
  index,
  total,
  status,
  variant,
  connectorStyle,
  clickable,
  onStepClick,
  isCurrent
}) {
  const showConnector = index < total - 1;
  const connectorCompleted = status === "completed";
  const marker = variant === "dot" ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: clsx("acko-steps-dot-marker", `acko-steps-dot-marker-${status}`),
    "aria-label": `Step ${index + 1} of ${total}: ${step.label ?? ""}, ${status}`,
    disabled: !clickable,
    onClick: () => clickable && onStepClick?.(index)
  }) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: clsx("acko-steps-marker", `acko-steps-marker-${status}`),
    "aria-label": `Step ${index + 1} of ${total}: ${step.label ?? ""}, ${status}`,
    disabled: !clickable,
    onClick: () => clickable && onStepClick?.(index)
  }, /*#__PURE__*/React.createElement(MarkerContent, {
    step: step,
    index: index,
    status: status,
    variant: variant
  }));
  return /*#__PURE__*/React.createElement("li", {
    className: "acko-steps-step acko-steps-step-vertical",
    "aria-current": isCurrent ? "step" : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-step-rail"
  }, marker, showConnector ? /*#__PURE__*/React.createElement(Connector, {
    vertical: true,
    connectorStyle: connectorStyle,
    completed: connectorCompleted
  }) : null), /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-step-content"
  }, /*#__PURE__*/React.createElement(LabelBlock, {
    step: step,
    status: status,
    vertical: true
  }), step.body ? /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-body"
  }, step.body) : null));
}

// ─── Segment Variant ─────────────────────────────────────────────────────────

function SegmentSteps({
  steps,
  statuses,
  size,
  currentIndex,
  onStepClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-steps-segment-wrapper", `acko-steps-${size}`)
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-segment-track",
    role: "progressbar",
    "aria-valuenow": currentIndex + 1,
    "aria-valuemin": 0,
    "aria-valuemax": steps.length,
    "aria-label": `Step ${currentIndex + 1} of ${steps.length}`
  }, steps.map((step, index) => {
    const status = statuses[index];
    const clickable = isClickable(step, status, onStepClick);
    const isCurrent = index === currentIndex;
    return /*#__PURE__*/React.createElement("button", {
      key: index,
      type: "button",
      className: clsx("acko-steps-segment-item", `acko-steps-segment-${status}`),
      "aria-label": `Step ${index + 1}: ${step.label ?? ""}, ${status}`,
      "aria-current": isCurrent ? "step" : undefined,
      disabled: !clickable,
      onClick: () => clickable && onStepClick?.(index)
    });
  })), /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-segment-labels"
  }, steps.map((step, index) => {
    const status = statuses[index];
    return step.label ? /*#__PURE__*/React.createElement("span", {
      key: index,
      className: clsx("acko-steps-segment-label", `acko-steps-label-${status}`)
    }, step.label) : null;
  })));
}

// ─── Mobile Collapse ─────────────────────────────────────────────────────────

function MobileCollapse({
  steps,
  statuses,
  currentIndex,
  onStepClick
}) {
  const activeStep = steps[currentIndex];
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-steps-mobile"
  }, /*#__PURE__*/React.createElement("ol", {
    className: "acko-steps-mobile-dots"
  }, steps.map((step, index) => {
    const status = statuses[index];
    const clickable = isClickable(step, status, onStepClick);
    return /*#__PURE__*/React.createElement("li", {
      key: index,
      className: "acko-steps-mobile-dot-item"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: clsx("acko-steps-dot-marker", `acko-steps-dot-marker-${status}`),
      "aria-label": `Step ${index + 1}: ${step.label ?? ""}, ${status}`,
      "aria-current": index === currentIndex ? "step" : undefined,
      disabled: !clickable,
      onClick: () => clickable && onStepClick?.(index)
    }));
  })), activeStep?.label ? /*#__PURE__*/React.createElement("span", {
    className: "acko-steps-mobile-label"
  }, activeStep.label) : null, /*#__PURE__*/React.createElement("span", {
    className: "acko-steps-mobile-count"
  }, Math.min(currentIndex + 1, steps.length), " of ", steps.length));
}

// ─── Root Component ───────────────────────────────────────────────────────────

// UX REVIEW: high parity-risk — verify active marker inset shadow against Flutter render.
const Steps = forwardRef(({
  steps,
  currentStep,
  variant = "numbered",
  orientation = "horizontal",
  size = "md",
  labelPlacement = "bottom",
  connector = "solid",
  collapseOnMobile = true,
  onStepClick,
  className
}, ref) => {
  const statuses = steps.map((step, index) => resolveStatus(step, index, currentStep));
  const currentIndex = Math.max(0, Math.min(statuses.findIndex(s => s === "active") >= 0 ? statuses.findIndex(s => s === "active") : currentStep, steps.length - 1));
  if (variant === "segment") {
    return /*#__PURE__*/React.createElement("nav", {
      ref: ref,
      className: clsx("acko-steps", className),
      "aria-label": "Progress"
    }, /*#__PURE__*/React.createElement(SegmentSteps, {
      steps: steps,
      statuses: statuses,
      size: size,
      currentIndex: currentIndex,
      onStepClick: onStepClick
    }));
  }
  const isVertical = orientation === "vertical";
  return /*#__PURE__*/React.createElement("nav", {
    ref: ref,
    className: clsx("acko-steps", `acko-steps-${size}`, `acko-steps-${variant}`, isVertical ? "acko-steps-vertical" : "acko-steps-horizontal", className),
    "aria-label": "Progress"
  }, !isVertical && collapseOnMobile ? /*#__PURE__*/React.createElement(MobileCollapse, {
    steps: steps,
    statuses: statuses,
    currentIndex: currentIndex,
    onStepClick: onStepClick
  }) : null, /*#__PURE__*/React.createElement("ol", {
    className: clsx("acko-steps-list", isVertical ? "acko-steps-list-vertical" : "acko-steps-list-horizontal")
  }, steps.map((step, index) => {
    const status = statuses[index];
    const clickable = isClickable(step, status, onStepClick);
    const isCurrent = index === currentIndex;
    return isVertical ? /*#__PURE__*/React.createElement(VerticalStep, {
      key: index,
      step: step,
      index: index,
      total: steps.length,
      status: status,
      variant: variant,
      connectorStyle: connector,
      clickable: clickable,
      onStepClick: onStepClick,
      isCurrent: isCurrent
    }) : /*#__PURE__*/React.createElement(HorizontalStep, {
      key: index,
      step: step,
      index: index,
      total: steps.length,
      status: status,
      variant: variant,
      labelPlacement: labelPlacement,
      connectorStyle: connector,
      clickable: clickable,
      onStepClick: onStepClick,
      isCurrent: isCurrent
    });
  })));
});
Steps.displayName = "Steps";
Object.assign(__ds_scope, { Steps });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Steps.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Tabs
   Ported from @acko/tabs (acko-design-system-react, v2_migration). Styling: css/components/tabs.css via styles.css */
const {
  forwardRef,
  useRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Tabs ----
const Tabs = forwardRef(({
  items,
  value,
  onChange,
  variant = "underline",
  indicatorPosition = "bottom",
  size = "md",
  fullWidth = false,
  className,
  onKeyDown,
  ...props
}, ref) => {
  const tabRefs = useRef([]);
  const activeIndex = items.findIndex(item => item.value === value && !item.disabled);
  const enabledIndexes = items.map((item, index) => item.disabled ? -1 : index).filter(index => index >= 0);
  const focusTab = index => {
    tabRefs.current[index]?.focus();
  };
  const moveFocus = (currentIndex, direction) => {
    if (enabledIndexes.length === 0) {
      return;
    }
    const currentEnabledIndex = enabledIndexes.indexOf(currentIndex);
    const nextEnabledIndex = currentEnabledIndex === -1 ? 0 : (currentEnabledIndex + direction + enabledIndexes.length) % enabledIndexes.length;
    focusTab(enabledIndexes[nextEnabledIndex]);
  };
  const handleKeyDown = event => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    const target = event.target;
    const currentIndex = tabRefs.current.findIndex(node => node === target);
    if (currentIndex < 0) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveFocus(currentIndex, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveFocus(currentIndex, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      if (enabledIndexes.length > 0) {
        focusTab(enabledIndexes[0]);
      }
    } else if (event.key === "End") {
      event.preventDefault();
      if (enabledIndexes.length > 0) {
        focusTab(enabledIndexes[enabledIndexes.length - 1]);
      }
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const item = items[currentIndex];
      if (item && !item.disabled) {
        onChange(item.value);
      }
    }
  };
  const listVariantClass = variant === "underline" && indicatorPosition === "top" ? "acko-tabs-list-underline-top" : `acko-tabs-list-${variant}`;

  // UX REVIEW: high parity-risk — verify against Flutter render
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: clsx("acko-tabs", fullWidth && "acko-tabs-full-width", className)
  }, props), /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-tabs-list", listVariantClass),
    role: "tablist",
    onKeyDown: handleKeyDown
  }, items.map((item, index) => {
    const active = item.value === value;
    const disabled = item.disabled ?? false;
    const tabIndex = !disabled && (active || activeIndex < 0 && index === enabledIndexes[0]) ? 0 : -1;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      ref: node => {
        tabRefs.current[index] = node;
      },
      type: "button",
      className: clsx("acko-tab", `acko-tab-${variant}`, `acko-tab-${size}`, fullWidth && "acko-tab-full-width"),
      role: "tab",
      "aria-selected": active,
      "aria-disabled": disabled,
      "data-state": active ? "active" : "inactive",
      "data-disabled": disabled ? "true" : undefined,
      tabIndex: tabIndex,
      disabled: disabled,
      onClick: () => {
        if (!disabled) {
          onChange(item.value);
        }
      }
    }, variant === "navigation" ? /*#__PURE__*/React.createElement("span", {
      className: "acko-tab-nav-indicator"
    }, item.icon ? /*#__PURE__*/React.createElement("span", {
      className: "acko-tab-icon",
      "aria-hidden": "true"
    }, item.icon) : null) : item.icon ? /*#__PURE__*/React.createElement("span", {
      className: "acko-tab-icon",
      "aria-hidden": "true"
    }, item.icon) : null, /*#__PURE__*/React.createElement("span", {
      className: "acko-tab-label"
    }, item.label), item.badge && item.badge > 0 ? /*#__PURE__*/React.createElement("span", {
      className: "acko-tab-badge",
      "aria-hidden": "true"
    }, item.badge > 99 ? "99+" : item.badge) : null);
  })));
});
Tabs.displayName = "Tabs";
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Dialog.jsx
try { (() => {
/* ACKO Design System — Dialog
   Ported from @acko/dialog (acko-design-system-react, v2_migration). Styling: css/components/dialog.css via styles.css */
const {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef
} = React;
const createPortal = (...args) => window.ReactDOM.createPortal(...args);
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Dialog ----

const Dialog = forwardRef(({
  open,
  onClose,
  title,
  description,
  size = "md",
  dismissible = true,
  children,
  footer,
  className
}, ref) => {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const hasHeader = Boolean(title || description || dismissible);
  useImperativeHandle(ref, () => panelRef.current);
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);
  if (!open) {
    return null;
  }
  const handleBackdropMouseDown = event => {
    if (dismissible && event.target === event.currentTarget) {
      onClose();
    }
  };
  const handleKeyDown = event => {
    if (dismissible && event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key === "Tab") {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el => !el.closest('[aria-hidden="true"]'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === first || document.activeElement === panel) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || document.activeElement === panel) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  };

  // UX REVIEW: high parity-risk — verify against Flutter render
  return createPortal(/*#__PURE__*/React.createElement("div", {
    className: "acko-dialog-backdrop",
    onMouseDown: handleBackdropMouseDown
  }, /*#__PURE__*/React.createElement("div", {
    ref: panelRef,
    className: clsx("acko-dialog", `acko-dialog-${size}`, !hasHeader && "acko-dialog-no-header", className),
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": title ? titleId : undefined,
    "aria-describedby": description ? descriptionId : undefined,
    tabIndex: -1,
    onKeyDown: handleKeyDown
  }, hasHeader ? /*#__PURE__*/React.createElement("div", {
    className: "acko-dialog-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-dialog-heading"
  }, title ? /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    className: "acko-dialog-title"
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    id: descriptionId,
    className: "acko-dialog-description"
  }, description) : null), dismissible ? /*#__PURE__*/React.createElement("button", {
    className: "acko-dialog-close",
    type: "button",
    "aria-label": "Close dialog",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(CloseIcon, null)) : null) : null, /*#__PURE__*/React.createElement("div", {
    className: "acko-dialog-body"
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    className: "acko-dialog-footer"
  }, footer) : null)), document.body);
});
Dialog.displayName = "Dialog";
function CloseIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4l8 8M12 4l-8 8",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Drawer.jsx
try { (() => {
/* ACKO Design System — Drawer
   Ported from @acko/drawer (acko-design-system-react, v2_migration). Styling: css/components/drawer.css via styles.css */
const {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState
} = React;
const createPortal = (...args) => window.ReactDOM.createPortal(...args);
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Drawer ----

const Drawer = forwardRef(({
  open,
  onClose,
  side = "right",
  size = "md",
  title,
  description,
  dismissible = true,
  scrollable = true,
  children,
  footer,
  className,
  bodyClassName
}, ref) => {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const hasHeader = Boolean(title || description || dismissible);
  useImperativeHandle(ref, () => panelRef.current);
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);
  if (!mounted || !open) {
    return null;
  }
  const handleBackdropMouseDown = event => {
    if (dismissible && event.target === event.currentTarget) {
      onClose();
    }
  };
  const handleKeyDown = event => {
    if (dismissible && event.key === "Escape") {
      event.stopPropagation();
      onClose();
    }
  };

  // UX REVIEW: high parity-risk — verify against Flutter render
  return createPortal(/*#__PURE__*/React.createElement("div", {
    className: clsx("acko-drawer-root", open && "acko-drawer-open"),
    "aria-hidden": open ? undefined : true
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-drawer-backdrop",
    onMouseDown: handleBackdropMouseDown
  }), /*#__PURE__*/React.createElement("div", {
    ref: panelRef,
    className: clsx("acko-drawer", `acko-drawer-${side}`, `acko-drawer-size-${size}`, !hasHeader && "acko-drawer-no-header", className),
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": title ? titleId : undefined,
    "aria-describedby": description ? descriptionId : undefined,
    tabIndex: -1,
    onKeyDown: handleKeyDown
  }, side === "bottom" ? /*#__PURE__*/React.createElement("div", {
    className: "acko-drawer-grab-handle",
    "aria-hidden": "true"
  }) : null, hasHeader ? /*#__PURE__*/React.createElement("div", {
    className: "acko-drawer-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-drawer-heading"
  }, title ? /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    className: "acko-drawer-title"
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    id: descriptionId,
    className: "acko-drawer-description"
  }, description) : null), dismissible ? /*#__PURE__*/React.createElement("button", {
    className: "acko-drawer-close",
    type: "button",
    "aria-label": "Close drawer",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(CloseIcon, null)) : null) : null, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-drawer-body", !scrollable && "acko-drawer-body-no-scroll", bodyClassName)
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    className: "acko-drawer-footer"
  }, footer) : null)), document.body);
});
Drawer.displayName = "Drawer";
function CloseIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4l8 8M12 4l-8 8",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }));
}
Object.assign(__ds_scope, { Drawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Drawer.jsx", error: String((e && e.message) || e) }); }

// components/selection/Toggle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Toggle
   Ported from @acko/toggle (acko-design-system-react, v2_migration). Styling: css/components/toggle.css via styles.css */
const {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Toggle ----
const ToggleGroupContext = createContext(null);
function isPressed(value, itemValue) {
  if (Array.isArray(value)) {
    return value.includes(itemValue);
  }
  return value === itemValue;
}
function useControllableToggle({
  pressed,
  defaultPressed,
  onPressedChange
}) {
  const [uncontrolledPressed, setUncontrolledPressed] = useState(defaultPressed ?? false);
  const isControlled = pressed !== undefined;
  const currentPressed = isControlled ? pressed : uncontrolledPressed;
  const setPressed = nextPressed => {
    if (!isControlled) {
      setUncontrolledPressed(nextPressed);
    }
    onPressedChange?.(nextPressed);
  };
  return [currentPressed, setPressed];
}
const Toggle = forwardRef(({
  pressed,
  defaultPressed,
  onPressedChange,
  variant = "default",
  size = "md",
  intent = "neutral",
  icon,
  disabled = false,
  children,
  className,
  onClick,
  type = "button",
  ...props
}, ref) => {
  const [currentPressed, setCurrentPressed] = useControllableToggle({
    pressed,
    defaultPressed,
    onPressedChange
  });
  const handleClick = event => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }
    setCurrentPressed(!currentPressed);
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    type: type,
    className: clsx("acko-toggle", `acko-toggle-${variant}`, `acko-toggle-${size}`, intent !== "neutral" && `acko-toggle-intent-${intent}`, currentPressed && "acko-toggle-pressed", className),
    "aria-pressed": currentPressed,
    "aria-disabled": disabled,
    disabled: disabled,
    "data-state": currentPressed ? "on" : "off",
    "data-disabled": disabled ? "true" : undefined,
    onClick: handleClick
  }, props), icon != null ? /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-icon"
  }, icon), /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-label"
  }, children)) : /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-label"
  }, children));
});
Toggle.displayName = "Toggle";
const ToggleGroup = forwardRef(({
  type,
  value,
  defaultValue,
  onValueChange,
  variant = "default",
  size = "md",
  stretch = false,
  children,
  className,
  ...props
}, ref) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? (type === "multiple" ? [] : ""));
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledValue;
  const contextValue = useMemo(() => {
    const setValue = itemValue => {
      const nextValue = type === "multiple" ? Array.isArray(currentValue) && currentValue.includes(itemValue) ? currentValue.filter(selectedValue => selectedValue !== itemValue) : [...(Array.isArray(currentValue) ? currentValue : []), itemValue] : currentValue === itemValue ? "" : itemValue;
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      onValueChange?.(nextValue);
    };
    return {
      type,
      value: currentValue,
      setValue,
      variant,
      size
    };
  }, [currentValue, isControlled, onValueChange, size, type, variant]);
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: clsx(stretch ? "acko-toggle-group-stretch" : "acko-toggle-group", className),
    role: "group"
  }, props), /*#__PURE__*/React.createElement(ToggleGroupContext.Provider, {
    value: contextValue
  }, children));
});
ToggleGroup.displayName = "ToggleGroup";
const ToggleGroupItem = forwardRef(({
  value,
  intent = "neutral",
  icon,
  disabled = false,
  children,
  className,
  onClick,
  type = "button",
  ...props
}, ref) => {
  const group = useContext(ToggleGroupContext);
  const pressed = isPressed(group?.value, value);
  const handleClick = event => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }
    group?.setValue(value);
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    type: type,
    className: clsx("acko-toggle", `acko-toggle-${group?.variant ?? "default"}`, `acko-toggle-${group?.size ?? "md"}`, intent !== "neutral" && `acko-toggle-intent-${intent}`, pressed && "acko-toggle-pressed", className),
    "aria-pressed": pressed,
    "aria-disabled": disabled,
    disabled: disabled,
    "data-state": pressed ? "on" : "off",
    "data-disabled": disabled ? "true" : undefined,
    "data-value": value,
    onClick: handleClick
  }, props), icon != null ? /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-icon"
  }, icon), /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-label"
  }, children)) : /*#__PURE__*/React.createElement("span", {
    className: "acko-toggle-label"
  }, children));
});
ToggleGroupItem.displayName = "ToggleGroupItem";
Object.assign(__ds_scope, { Toggle, ToggleGroup, ToggleGroupItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/Toggle.jsx", error: String((e && e.message) || e) }); }

// components/type/Typography.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Typography
   Ported from @acko/typography (acko-design-system-react, v2_migration). Styling: css/components/typography.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- constants ----
const TEXT_STYLES = ["display-md", "display-lg", "display-xl", "display-2xl", "heading-xs", "heading-sm", "heading-md", "heading-lg", "heading-xl", "heading-2xl", "body-sm-regular", "body-sm-medium", "body-md-regular", "body-md-medium", "body-md-semibold", "body-lg-regular", "body-lg-medium", "label-xs-regular", "label-xs-medium", "label-xs-semibold", "label-sm-regular", "label-sm-medium", "label-sm-semibold", "label-md-regular", "label-md-medium", "label-md-semibold", "label-lg-regular", "label-lg-medium", "label-lg-semibold", "label-xl-regular", "label-xl-medium", "label-xl-semibold", "label-2xl-regular", "label-2xl-medium", "label-2xl-semibold", "label-3xl-semibold", "helper-xs-regular", "helper-xs-medium", "helper-sm-regular", "helper-sm-medium", "article-md-regular", "article-md-semibold", "article-lg-regular", "article-lg-semibold"];

// ---- Typography ----
function defaultElement(textStyle) {
  if (textStyle.startsWith("display-")) return "h1";
  if (textStyle.startsWith("heading-")) {
    const size = textStyle.replace("heading-", "");
    if (size === "xl" || size === "2xl") return "h2";
    return "h3";
  }
  if (textStyle.startsWith("body-") || textStyle.startsWith("article-")) return "p";
  return "span";
}
const Typography = forwardRef(({
  textStyle,
  as,
  color = "primary",
  align = "left",
  truncate = false,
  italic = false,
  underline = false,
  className,
  children,
  ...props
}, ref) => {
  const Component = as ?? defaultElement(textStyle);
  const rootClass = clsx("acko-typography", `acko-text-${textStyle}`, `acko-text-color-${color}`, `acko-typography-align-${align}`, italic && "acko-text-italic", underline && "acko-text-underline", truncate && "acko-typography-truncate", className);
  return /*#__PURE__*/React.createElement(Component, _extends({
    ref: ref,
    className: rootClass
  }, props), children);
});
Typography.displayName = "Typography";
Object.assign(__ds_scope, { Typography });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/Typography.jsx", error: String((e && e.message) || e) }); }

// components/display/Accordion.jsx
try { (() => {
/* ACKO Design System — Accordion
   Ported from @acko/accordion (acko-design-system-react, v2_migration). Styling: css/components/accordion.css via styles.css */
const {
  createContext,
  useContext,
  useCallback,
  useState,
  forwardRef,
  useId,
  useMemo
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Accordion.types ----

// ---- Accordion.constants ----
/** Figma Accordion `Size` values (header 48 / 56 / 66px). */
const ACCORDION_SIZES = ["sm", "md", "lg"];

/** `single`: one item open at a time. `multiple`: any number open. */
const ACCORDION_TYPES = ["single", "multiple"];

/** Values used when the matching prop is not passed. */
const ACCORDION_DEFAULTS = {
  size: "sm",
  collapsible: true
};
/** Title text style per size (Figma: Body/MD/Medium, Body/LG/Medium, 18/26 Medium). LG line height set in CSS. */
const ACCORDION_TITLE_STYLE = {
  sm: "body-md-medium",
  md: "body-lg-medium",
  lg: "label-xl-medium"
};

/** Body text style per size (Figma: Body/MD/Regular, Body/LG/Regular, 18/26 Regular). LG line height set in CSS. */
const ACCORDION_BODY_STYLE = {
  sm: "body-md-regular",
  md: "body-lg-regular",
  lg: "label-xl-regular"
};

// ---- Accordion.classes ----
/** Root classes; the size class sets the per-size custom properties. Internal. */
function getAccordionClassName(size, className) {
  return clsx("acko-accordion", `acko-accordion-${size}`, className);
}

/** Item classes for the open and disabled states. Internal. */
function getAccordionItemClassName({
  open,
  disabled,
  className
}) {
  return clsx("acko-accordion-item", open && "acko-accordion-item-open", disabled && "acko-accordion-item-disabled", className);
}

// ---- Accordion.context ----
const AccordionContext = createContext(null);

/** Reads the parent Accordion; throws when an AccordionItem is used on its own. */
function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("<AccordionItem> must be rendered inside <Accordion>.");
  }
  return context;
}

// ---- hooks/useAccordionState ----
function toArray(value) {
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}
/**
 * Open-item state for an accordion: controlled (`value`) or uncontrolled
 * (`defaultValue`), with single / multiple and collapsible rules.
 */
function useAccordionState({
  type,
  value,
  defaultValue,
  collapsible,
  onChange
}) {
  const [uncontrolled, setUncontrolled] = useState(() => toArray(defaultValue));
  const isControlled = value !== undefined;
  const openValues = isControlled ? toArray(value) : uncontrolled;
  const isOpen = useCallback(itemValue => openValues.includes(itemValue), [openValues]);
  const toggle = useCallback(itemValue => {
    const wasOpen = openValues.includes(itemValue);
    let next;
    if (type === "single") {
      next = wasOpen ? collapsible ? [] : openValues : [itemValue];
    } else {
      next = wasOpen ? openValues.filter(v => v !== itemValue) : [...openValues, itemValue];
    }
    if (next === openValues) return;
    if (!isControlled) setUncontrolled(next);
    onChange?.(next);
  }, [openValues, type, collapsible, isControlled, onChange]);
  return {
    isOpen,
    toggle
  };
}

// ---- parts/AccordionItem ----
function ChevronIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }));
}

/**
 * One accordion row — maps 1:1 to a Figma Accordion instance
 * (`Size` from the parent Accordion, `State=Open` → parent `defaultValue`,
 * `State=Disabled` → `disabled`, "Title Text" → `title`, "Body Text" → `children`).
 *
 * @example
 * <AccordionItem value="cover" title="What does the policy cover?">
 *   Own damage, third-party liability and personal accident cover.
 * </AccordionItem>
 */
const AccordionItem = forwardRef(({
  value,
  title,
  children,
  disabled = false,
  className
}, ref) => {
  const {
    size,
    rootId,
    isOpen,
    toggle
  } = useAccordionContext();
  const open = isOpen(value);
  const triggerId = `${rootId}-${value}-trigger`;
  const contentId = `${rootId}-${value}-content`;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: getAccordionItemClassName({
      open,
      disabled,
      className
    })
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    id: triggerId,
    className: "acko-accordion-trigger",
    "aria-expanded": open,
    "aria-controls": contentId,
    disabled: disabled,
    onClick: () => toggle(value)
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: ACCORDION_TITLE_STYLE[size],
    as: "span",
    className: "acko-accordion-title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "acko-accordion-chevron",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChevronIcon, null))), /*#__PURE__*/React.createElement("div", {
    id: contentId,
    role: "region",
    "aria-labelledby": triggerId,
    className: "acko-accordion-panel",
    inert: !open
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-accordion-panel-clip"
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: ACCORDION_BODY_STYLE[size],
    as: "div",
    className: "acko-accordion-body"
  }, children))));
});
AccordionItem.displayName = "AccordionItem";

// ---- Accordion ----
/**
 * Expandable sections — Figma Umbrella DS 2.0 → Accordion (7104:182):
 * 3 sizes × 4 states. Compose with {@link AccordionItem}; each item is one
 * Figma Accordion instance (header, body, bottom divider).
 *
 * Styled by `@acko/css/accordion.css`, which the app must import once. For a
 * card look, place it inside `<Card>`.
 *
 * @example
 * <Accordion type="single" size="md" defaultValue="cover">
 *   <AccordionItem value="cover" title="What does the policy cover?">
 *     Own damage, third-party liability and personal accident cover.
 *   </AccordionItem>
 *   <AccordionItem value="claim" title="How do I raise a claim?">
 *     From the app, in under two minutes.
 *   </AccordionItem>
 * </Accordion>
 *
 * @see {@link AccordionProps} and {@link AccordionItemProps}.
 */
const Accordion = forwardRef(({
  type,
  children,
  size = ACCORDION_DEFAULTS.size,
  defaultValue,
  value,
  collapsible = ACCORDION_DEFAULTS.collapsible,
  onChange,
  className
}, ref) => {
  const rootId = useId();
  const {
    isOpen,
    toggle
  } = useAccordionState({
    type,
    value,
    defaultValue,
    collapsible,
    onChange
  });
  const context = useMemo(() => ({
    size,
    rootId,
    isOpen,
    toggle
  }), [size, rootId, isOpen, toggle]);
  return /*#__PURE__*/React.createElement(AccordionContext.Provider, {
    value: context
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: getAccordionClassName(size, className)
  }, children));
});
Accordion.displayName = "Accordion";
Object.assign(__ds_scope, { AccordionItem, Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Avatar
   Ported from @acko/avatar (acko-design-system-react, v2_migration). Styling: css/components/avatar.css via styles.css */
const {
  forwardRef,
  useEffect,
  useState
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Avatar.types ----

// ---- Avatar.constants ----
/** Figma Avatar `Size` values in px (Umbrella DS 2.0, node 7252:213). */
const AVATAR_SIZES = [24, 32, 40, 48, 64];

/** Figma Avatar `Layout`: text below (stacked) or beside (horizontal) the avatar. */
const AVATAR_LAYOUTS = ["stacked", "horizontal"];

/** Sizes that support the progress ring (Figma "Avatar progress — all sizes", 17165:376). */
const AVATAR_PROGRESS_SIZES = [40, 48, 64];

/** Values used when `size` / `layout` are not passed. */
const AVATAR_DEFAULTS = {
  size: 40,
  layout: "stacked"
};

/**
 * Figma text styles per size.
 * - initials: 24 Helper/XS/Medium · 32 Label/SM/Semibold · 40 Body/MD/Medium ·
 *   48 18/26 Semibold · 64 24/30 Medium (48/64 adjusted in CSS).
 * - name / subtext: Avatar Text SM (24), MD (32, 40), LG (48, 64).
 */
const AVATAR_TEXT_STYLES = {
  24: {
    initials: "helper-xs-medium",
    name: "label-xs-medium",
    subtext: "label-xs-regular"
  },
  32: {
    initials: "label-sm-semibold",
    name: "label-sm-medium",
    subtext: "label-xs-regular"
  },
  40: {
    initials: "body-md-medium",
    name: "label-sm-medium",
    subtext: "label-xs-regular"
  },
  48: {
    initials: "label-xl-semibold",
    name: "label-md-medium",
    subtext: "label-sm-regular"
  },
  64: {
    initials: "heading-xl",
    name: "label-md-medium",
    subtext: "label-sm-regular"
  }
};

/** Figma `.Avatar Progress` stroke width per size (px). */
const AVATAR_PROGRESS_STROKE = {
  40: 2,
  48: 2,
  64: 2
};

// ---- Avatar.classes ----
/** The circle: size sets the --acko-avatar-* custom properties. */
function getAvatarClassName(size, story, className) {
  return clsx("acko-avatar", `acko-avatar-${size}`, story && "acko-avatar-story", className);
}

/** Avatar + name / subtext wrapper. Carries the size class too, for the gap. */
function getAvatarBlockClassName(size, layout, className) {
  return clsx("acko-avatar-block", `acko-avatar-${size}`, `acko-avatar-block-${layout}`, className);
}

// ---- parts/AvatarProgress ----
/**
 * Figma `.Avatar Progress` (17165:375): a track ring with an arc from 12 o'clock,
 * clockwise, round caps. Sits inside the avatar's footprint.
 */
function AvatarProgress({
  size,
  value
}) {
  const stroke = AVATAR_PROGRESS_STROKE[size];
  const center = size / 2;
  const radius = (size - stroke) / 2;
  const percent = Math.min(100, Math.max(0, value));
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-avatar-progress",
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": percent
  }, /*#__PURE__*/React.createElement("circle", {
    className: "acko-avatar-progress-track",
    cx: center,
    cy: center,
    r: radius,
    strokeWidth: stroke
  }), percent > 0 ? /*#__PURE__*/React.createElement("circle", {
    className: "acko-avatar-progress-fill",
    cx: center,
    cy: center,
    r: radius,
    strokeWidth: stroke,
    pathLength: 100,
    strokeDasharray: `${percent} 100`,
    transform: `rotate(-90 ${center} ${center})`
  }) : null);
}

// ---- Avatar ----
function isProgressSize(size) {
  return AVATAR_PROGRESS_SIZES.includes(size);
}

/**
 * A person's photo or initials in a circle, with optional status dot, story or
 * progress ring, and name / subtext.
 *
 * Figma: Umbrella DS 2.0 → Avatar (7252:213) — `Type` Initials / Image / Story ×
 * `Size` 24–64 × `Layout` Stacked / Horizontal, plus Show Status, Show Progress
 * and Show Text.
 *
 * @example
 * <Avatar initials="AB" />
 * <Avatar src={photo} alt="Dr. Mohan" size={48} name="Dr. Mohan" subtext="Your GP" online />
 * <Avatar initials="AB" size={64} progress={60} />
 */
const Avatar = forwardRef(function Avatar({
  src,
  alt,
  initials,
  size = AVATAR_DEFAULTS.size,
  online = false,
  story = false,
  progress,
  name,
  subtext,
  layout = AVATAR_DEFAULTS.layout,
  className,
  ...props
}, ref) {
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [src]);
  const showImage = Boolean(src) && !imageFailed;
  const showInitials = !showImage && Boolean(initials);
  const showProgress = !story && progress !== undefined && isProgressSize(size);
  const hasText = Boolean(name || subtext);
  const styles = AVATAR_TEXT_STYLES[size];
  const avatar = /*#__PURE__*/React.createElement("div", _extends({
    ref: hasText ? undefined : ref,
    className: getAvatarClassName(size, story, hasText ? undefined : className)
  }, hasText ? {} : props), /*#__PURE__*/React.createElement("div", {
    className: "acko-avatar-face",
    role: showImage ? undefined : alt ? "img" : undefined,
    "aria-label": showImage ? undefined : alt
  }, showImage ? /*#__PURE__*/React.createElement("img", {
    className: "acko-avatar-img",
    src: src,
    alt: alt ?? "",
    onError: () => setImageFailed(true)
  }) : showInitials ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: styles.initials,
    className: "acko-avatar-initials",
    "aria-hidden": alt ? true : undefined
  }, initials) : null), showProgress ? /*#__PURE__*/React.createElement(AvatarProgress, {
    size: size,
    value: progress
  }) : null, online ? /*#__PURE__*/React.createElement("span", {
    className: "acko-avatar-status",
    role: "img",
    "aria-label": "Online"
  }) : null);
  if (!hasText) return avatar;
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: getAvatarBlockClassName(size, layout, className)
  }, props), avatar, /*#__PURE__*/React.createElement("div", {
    className: "acko-avatar-text"
  }, name ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: styles.name,
    className: "acko-avatar-name"
  }, name) : null, subtext ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: styles.subtext,
    className: "acko-avatar-subtext"
  }, subtext) : null));
});
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
/* ACKO Design System — Badge
   Ported from @acko/badge (acko-design-system-react, v2_migration). Styling: css/components/badge.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Badge.types ----

// ---- Badge.constants ----
/** Figma Badge `Style`. */
const BADGE_VARIANTS = ["solid", "outline"];

/** Figma Badge `Size` (pill 20 / 24 / 28px). */
const BADGE_SIZES = ["sm", "md", "lg"];

/** Figma `Colour` (Badge and CounterBadge). `black` has no Outline style. */
const BADGE_COLORS = ["purple", "green", "blue", "orange", "pink", "red", "grey", "black"];

/** Figma CounterBadge `Size` (16 / 20px). */
const COUNTER_BADGE_SIZES = ["sm", "md"];

/** Values used when the matching prop is not passed. */
const BADGE_DEFAULTS = {
  variant: "solid",
  color: "purple",
  size: "sm"
};
const COUNTER_BADGE_DEFAULTS = {
  color: "purple",
  size: "sm",
  max: 99
};

/** Label text style per size (Figma Label/XS, Label/SM, Label/MD Medium). */
const BADGE_TEXT_STYLE = {
  sm: "label-xs-medium",
  md: "label-sm-medium",
  lg: "label-md-medium"
};

/** Count text style per size (Figma Label/XS, Label/MD Medium). */
const COUNTER_BADGE_TEXT_STYLE = {
  sm: "label-xs-medium",
  md: "label-md-medium"
};

// ---- Badge.classes ----
/** Badge classes. `black` has no Outline in Figma, so it always resolves to solid. Internal. */
function getBadgeClassName({
  variant,
  color,
  size,
  className
}) {
  const resolvedVariant = color === "black" ? "solid" : variant;
  return clsx("acko-badge", `acko-badge-${resolvedVariant}-${color}`, `acko-badge-${size}`, className);
}

/** Counter badge classes. Internal. */
function getCounterBadgeClassName({
  color,
  size,
  className
}) {
  return clsx("acko-counter-badge", `acko-counter-badge-${color}`, `acko-counter-badge-${size}`, className);
}

// ---- parts/CounterBadge ----
/**
 * Numeric count pill — Figma Umbrella DS 2.0 → CounterBadge-NEW (8103:2324):
 * Colour (8) × Size (SM 16 / MD 20). Counts above `max` show as `max+`.
 *
 * The visible number is the accessible text; give the surrounding control an
 * accessible name that explains it (e.g. "Notifications, 3 unread").
 *
 * @example
 * <CounterBadge count={3} color="red" />
 */
const CounterBadge = forwardRef(({
  count,
  max = COUNTER_BADGE_DEFAULTS.max,
  color = COUNTER_BADGE_DEFAULTS.color,
  size = COUNTER_BADGE_DEFAULTS.size,
  className
}, ref) => /*#__PURE__*/React.createElement("span", {
  ref: ref,
  className: getCounterBadgeClassName({
    color,
    size,
    className
  })
}, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
  textStyle: COUNTER_BADGE_TEXT_STYLE[size],
  as: "span",
  className: "acko-counter-badge-label"
}, count > max ? `${max}+` : String(count))));
CounterBadge.displayName = "CounterBadge";

// ---- Badge ----
/**
 * Status label — Figma Umbrella DS 2.0 → Badge-NEW (8103:2324):
 * Colour (8) × Size (3) × Style (Solid, Outline; Black is Solid only).
 * Props map 1:1 to the Figma properties for Code Connect.
 *
 * Styled by `@acko/css/badge.css`, which the app must import once.
 *
 * @example
 * <Badge color="green" icon={<Check />}>Active</Badge>
 *
 * @example
 * <Badge variant="outline" color="orange" size="md">Expiring soon</Badge>
 *
 * @see {@link BadgeProps} for every prop. For numbers, use {@link CounterBadge}.
 */
const Badge = forwardRef(({
  children,
  variant = BADGE_DEFAULTS.variant,
  color = BADGE_DEFAULTS.color,
  size = BADGE_DEFAULTS.size,
  icon,
  className
}, ref) => /*#__PURE__*/React.createElement("span", {
  ref: ref,
  className: getBadgeClassName({
    variant,
    color,
    size,
    className
  })
}, icon ? /*#__PURE__*/React.createElement("span", {
  className: "acko-badge-icon-el",
  "aria-hidden": "true"
}, icon) : null, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
  textStyle: BADGE_TEXT_STYLE[size],
  as: "span",
  className: "acko-badge-label"
}, children)));
Badge.displayName = "Badge";
Object.assign(__ds_scope, { CounterBadge, Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
/* ACKO Design System — Alert
   Ported from @acko/alert (acko-design-system-react, v2_migration). Styling: css/components/alert.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Alert ----
const Alert = forwardRef(({
  variant,
  title,
  children,
  icon,
  layout = "standard",
  dismissible = false,
  onDismiss,
  className
}, ref) => {
  const visualIcon = icon ?? /*#__PURE__*/React.createElement(StatusInfoIcon, null);
  const showDismiss = layout === "standard" && dismissible;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    role: "alert",
    className: clsx("acko-alert", `acko-alert-${variant}`, `acko-alert--${layout}`, className)
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-alert-icon",
    "aria-hidden": "true"
  }, visualIcon), /*#__PURE__*/React.createElement("div", {
    className: "acko-alert-content"
  }, title ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "body-md-medium",
    as: "p",
    className: "acko-alert-title"
  }, title) : null, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "body-md-regular",
    color: "secondary",
    as: "p",
    className: "acko-alert-body"
  }, children)), showDismiss ? /*#__PURE__*/React.createElement("button", {
    className: "acko-alert-dismiss",
    type: "button",
    "aria-label": "Dismiss alert",
    onClick: onDismiss
  }, /*#__PURE__*/React.createElement(DismissIcon, null)) : null);
});
Alert.displayName = "Alert";

/** Figma 7449:488 — circle-i status icon for every intent; color comes from variant tokens. */
function StatusInfoIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.5",
    stroke: "currentColor",
    strokeWidth: "1.25"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7.2V11",
    stroke: "currentColor",
    strokeWidth: "1.25",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 5.2H8.01",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }));
}
function DismissIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 5L11 11M11 5L5 11",
    stroke: "currentColor",
    strokeWidth: "1.25",
    strokeLinecap: "round"
  }));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Progress.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Progress
   Ported from @acko/progress (acko-design-system-react, v2_migration). Styling: css/components/progress.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Progress ----
const normalizeMax = max => {
  return Number.isFinite(max) && max > 0 ? max : 100;
};
const clampValue = (value, max) => {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(Math.max(value, 0), max);
};
const percentageFromValue = (value, max) => {
  return Math.round(clampValue(value, max) / max * 100);
};
const Progress = forwardRef(({
  value,
  max = 100,
  variant = "bar",
  size = "md",
  color = "primary",
  segments = 4,
  showLabel = false,
  label,
  helperText,
  disabled = false,
  animated = false,
  children,
  className,
  ...props
}, ref) => {
  const normalizedMax = normalizeMax(max);
  const clampedValue = clampValue(value, normalizedMax);
  const percentage = percentageFromValue(value, normalizedMax);
  const safeSegments = Math.max(Math.trunc(segments) || 1, 1);
  const filledSegments = Math.ceil(percentage / 100 * safeSegments);
  const progressStyle = {
    "--acko-progress-percent": percentage
  };
  const valueText = disabled ? "—" : `${percentage}%`;
  const showLabelRow = variant !== "circular" && (showLabel || Boolean(label));
  const labelRow = showLabelRow ? /*#__PURE__*/React.createElement("div", {
    className: "acko-progress-label-wrapper"
  }, label ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "body-md-medium",
    as: "span",
    className: "acko-progress-label"
  }, label) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "body-md-medium",
    as: "span",
    className: "acko-progress-value"
  }, valueText)) : null;
  return /*#__PURE__*/React.createElement("div", _extends({}, props, {
    ref: ref,
    role: "progressbar",
    "aria-valuenow": disabled ? undefined : clampedValue,
    "aria-valuemin": 0,
    "aria-valuemax": normalizedMax,
    "aria-label": label,
    "aria-valuetext": disabled ? undefined : valueText,
    "aria-disabled": disabled || undefined,
    className: clsx("acko-progress", `acko-progress-${variant}-root`, disabled && "acko-progress-disabled", animated && variant === "bar" && !disabled && "acko-progress-animated", className),
    style: {
      ...props.style,
      ...progressStyle
    }
  }), variant === "circular" ? /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-progress-circular", `acko-progress-circular-${size}`)
  }, /*#__PURE__*/React.createElement("svg", {
    className: "acko-progress-circular-svg",
    viewBox: "0 0 100 100",
    "aria-hidden": "true",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("circle", {
    className: "acko-progress-circular-track",
    cx: "50",
    cy: "50",
    r: "45"
  }), /*#__PURE__*/React.createElement("circle", {
    className: clsx("acko-progress-circular-bar", `acko-progress-circular-bar-${color}`),
    cx: "50",
    cy: "50",
    r: "45",
    pathLength: "100"
  })), /*#__PURE__*/React.createElement("div", {
    className: "acko-progress-circular-content"
  }, children ?? (showLabel ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "body-md-medium",
    as: "span",
    className: "acko-progress-circular-label"
  }, valueText) : null))) : variant === "segmented" ? /*#__PURE__*/React.createElement(React.Fragment, null, labelRow, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-progress-segmented", `acko-progress-track-${size}`)
  }, Array.from({
    length: safeSegments
  }, (_, index) => {
    const filled = index < filledSegments;
    return /*#__PURE__*/React.createElement("div", {
      key: index,
      className: clsx("acko-progress-segment", filled && "acko-progress-segment-filled", filled && `acko-progress-bar-${color}`)
    });
  }))) : /*#__PURE__*/React.createElement(React.Fragment, null, labelRow, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-progress-track", `acko-progress-track-${size}`)
  }, /*#__PURE__*/React.createElement("div", {
    className: clsx("acko-progress-bar", `acko-progress-bar-${color}`)
  })), helperText ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "helper-sm-medium",
    as: "span",
    className: "acko-progress-helper-text"
  }, helperText) : null));
});
Progress.displayName = "Progress";
Object.assign(__ds_scope, { Progress });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Progress.jsx", error: String((e && e.message) || e) }); }

// components/inputs/OtpInput.jsx
try { (() => {
/* ACKO Design System — OtpInput
   Ported from @acko/otp-input (acko-design-system-react, v2_migration). Styling: css/components/otp-input.css via styles.css */
const {
  useRef,
  forwardRef,
  useId
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- OtpInput.types ----

// ---- OtpInput.constants ----
/** Figma OTP Input `Size` values (Umbrella DS 2.0, node 7101:374). Cells are 40 / 48 / 56px. */
const OTP_INPUT_SIZES = ["sm", "md", "lg"];

/** Figma OTP Input `Cells` values. */
const OTP_INPUT_LENGTHS = [4, 6];

/** Values used when `size` / `length` are not passed. */
const OTP_INPUT_DEFAULTS = {
  size: "md",
  length: 6,
  "aria-label": "One-time password"
};

/**
 * Digit text style per size. Figma: SM Body/LG/Medium (16/24); MD and LG
 * Typeface/Size/lg + Line height/md (18/26) — the 26px line height is set in CSS.
 */
const OTP_INPUT_DIGIT_STYLE = {
  sm: "body-lg-medium",
  md: "label-xl-medium",
  lg: "label-xl-medium"
};

/** Fixed copy of the Figma OTP Resend instance (17012:35). */
const OTP_INPUT_RESEND_COPY = {
  timer: "Resend OTP in",
  link: "Resend OTP"
};

// ---- OtpInput.classes ----
/** Root: size sets the cell custom properties; state classes recolour cells and message. */
function getOtpInputClassName({
  size,
  invalid,
  success,
  disabled,
  className
}) {
  return clsx("acko-otp", `acko-otp-${size}`, invalid && "acko-otp-error", success && "acko-otp-success", disabled && "acko-otp-disabled", className);
}

/** One digit cell. Uses the Typography utility class so the digit matches the Figma text style. */
function getOtpCellClassName(size) {
  return clsx("acko-otp-cell", `acko-text-${OTP_INPUT_DIGIT_STYLE[size]}`);
}

// ---- hooks/useOtpCells ----
/** Keeps digits only. */
function sanitizeOtp(value) {
  return value.replace(/\D/g, "");
}

/**
 * Cell-by-cell OTP entry: typing advances, Backspace steps back, arrows move,
 * and a paste or SMS autofill spreads the code across the cells.
 */
function useOtpCells(value, length, onChange) {
  const inputRefs = useRef([]);
  const digits = Array.from({
    length
  }, (_, index) => sanitizeOtp(value)[index] ?? "");
  const emit = next => onChange(next.join("").slice(0, length));
  const focusCell = index => {
    const input = inputRefs.current[Math.max(0, Math.min(index, length - 1))];
    input?.focus();
    input?.select();
  };

  /** Writes `text` from `index` onward and focuses the cell after it. */
  const fillFrom = (index, text) => {
    const next = [...digits];
    const chunk = text.slice(0, length - index);
    chunk.split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    emit(next);
    focusCell(index + chunk.length);
  };
  const onCellChange = (index, event) => {
    const raw = event.currentTarget.value;
    const typed = sanitizeOtp(raw);
    if (raw === "") {
      const next = [...digits];
      next[index] = "";
      emit(next);
      return;
    }
    if (typed === "") return;

    // Typing into a filled cell: keep the new digit, not the old one.
    if (typed.length === 2 && digits[index]) {
      fillFrom(index, typed[0] === digits[index] ? typed[1] : typed[0]);
      return;
    }
    fillFrom(index, typed);
  };
  const onCellKeyDown = (index, event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusCell(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusCell(index + 1);
    } else if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = "";
      emit(next);
      focusCell(index - 1);
    }
  };
  const onCellPaste = (index, event) => {
    event.preventDefault();
    const pasted = sanitizeOtp(event.clipboardData.getData("text"));
    if (pasted) fillFrom(index, pasted);
  };
  const cellRef = index => node => {
    inputRefs.current[index] = node;
  };
  return {
    digits,
    cellRef,
    onCellChange,
    onCellKeyDown,
    onCellPaste
  };
}

// ---- parts/OtpInputResend ----
/** Figma "OTP Resend" (17012:35): a countdown, or the resend link once it reaches zero. */
function OtpInputResend({
  resendIn,
  onResend
}) {
  if (resendIn) {
    return /*#__PURE__*/React.createElement(__ds_scope.Typography, {
      as: "p",
      textStyle: "helper-sm-regular",
      className: "acko-otp-resend"
    }, OTP_INPUT_RESEND_COPY.timer, " ", resendIn);
  }
  if (!onResend) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-otp-resend"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-otp-resend-link",
    onClick: onResend
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: "label-md-medium"
  }, OTP_INPUT_RESEND_COPY.link)));
}

// ---- OtpInput ----
/**
 * One-time-password entry: one cell per digit, with an optional message and
 * resend row underneath.
 *
 * Figma: Umbrella DS 2.0 → OTP Input (7101:374) — `Size` SM/MD/LG × `Cells` 4/6 ×
 * `State` Default, Active, Filled, Error, Success, Disabled. Active and Filled
 * follow focus and `value`; the rest map to props.
 *
 * @example
 * <OtpInput value={otp} onChange={setOtp} resendIn="00:30" />
 * <OtpInput value={otp} onChange={setOtp} errorText="Invalid code" onResend={resend} />
 */
const OtpInput = forwardRef(function OtpInput({
  value,
  onChange,
  length = OTP_INPUT_DEFAULTS.length,
  size = OTP_INPUT_DEFAULTS.size,
  disabled = false,
  error = false,
  errorText,
  success = false,
  successText,
  resendIn,
  onResend,
  className,
  "aria-label": ariaLabel = OTP_INPUT_DEFAULTS["aria-label"],
  "aria-labelledby": ariaLabelledBy
}, ref) {
  const baseId = useId();
  const messageId = `${baseId}-message`;
  const {
    digits,
    cellRef,
    onCellChange,
    onCellKeyDown,
    onCellPaste
  } = useOtpCells(value, length, onChange);
  const invalid = !disabled && (error || Boolean(errorText));
  const succeeded = !disabled && !invalid && success;
  const message = invalid ? errorText : succeeded ? successText : undefined;
  // Figma: Success and Disabled show no resend row.
  const showResend = !disabled && !succeeded;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: getOtpInputClassName({
      size,
      invalid,
      success: succeeded,
      disabled,
      className
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-otp-cells",
    role: "group",
    "aria-label": ariaLabelledBy ? undefined : ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": message ? messageId : undefined
  }, digits.map((digit, index) => /*#__PURE__*/React.createElement("input", {
    key: index,
    ref: cellRef(index),
    className: getOtpCellClassName(size),
    value: digit,
    type: "text",
    inputMode: "numeric",
    pattern: "[0-9]*",
    autoComplete: index === 0 ? "one-time-code" : "off",
    "aria-label": `Digit ${index + 1} of ${length}`,
    "aria-invalid": invalid || undefined,
    disabled: disabled,
    onChange: event => onCellChange(index, event),
    onFocus: event => event.currentTarget.select(),
    onKeyDown: event => onCellKeyDown(index, event),
    onPaste: event => onCellPaste(index, event)
  }))), message ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: messageId,
    as: "p",
    textStyle: "helper-sm-regular",
    className: "acko-otp-message"
  }, message) : null, showResend ? /*#__PURE__*/React.createElement(OtpInputResend, {
    resendIn: resendIn,
    onResend: onResend
  }) : null);
});
Object.assign(__ds_scope, { OtpInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/OtpInput.jsx", error: String((e && e.message) || e) }); }

// components/inputs/TextInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — TextInput
   Ported from @acko/text-input (acko-design-system-react, v2_migration). Styling: css/components/text-input.css via styles.css */
const {
  useState,
  forwardRef,
  useId
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- TextInput.types ----

// ---- TextInput.constants ----
/** Figma TextInput `Size` values (surface 40 / 48 / 56px). */
const TEXT_INPUT_SIZES = ["sm", "md", "lg"];

/** Semantic input types. Each one sets native attributes and a formatter. */
const TEXT_INPUT_TYPES = ["text", "name", "email", "phone", "number", "decimal", "currency", "url", "search", "password", "newPassword", "pincode", "aadhaar", "pan", "registrationNumber"];

/** Values used when `size` is not passed. */
const TEXT_INPUT_DEFAULTS = {
  size: "md"
};
/** Label text style per size (Figma: Label/MD/Medium, Label/MD/Medium, Body/LG/Medium). */
const TEXT_INPUT_LABEL_STYLE = {
  sm: "body-md-medium",
  md: "body-md-medium",
  lg: "body-lg-medium"
};

/**
 * Helper / error / count text style per size (Figma: Helper/SM/Regular at SM
 * and MD; 14px at LG — its 18px line height is set in text-input.css).
 */
const TEXT_INPUT_MESSAGE_STYLE = {
  sm: "helper-sm-regular",
  md: "helper-sm-regular",
  lg: "body-md-regular"
};
/** Native `<input>` attributes derived from each semantic input type. */
const TEXT_INPUT_TYPE_ATTRS = {
  text: {
    type: "text"
  },
  name: {
    type: "text",
    inputMode: "text",
    autoComplete: "name"
  },
  email: {
    type: "email",
    inputMode: "email",
    autoComplete: "email"
  },
  phone: {
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel"
  },
  number: {
    type: "number",
    inputMode: "numeric"
  },
  decimal: {
    type: "number",
    inputMode: "decimal"
  },
  currency: {
    type: "number",
    inputMode: "decimal",
    autoComplete: "transaction-amount"
  },
  url: {
    type: "url",
    inputMode: "url",
    autoComplete: "url"
  },
  search: {
    type: "search",
    inputMode: "search"
  },
  password: {
    type: "password",
    autoComplete: "current-password"
  },
  newPassword: {
    type: "password",
    autoComplete: "new-password"
  },
  pincode: {
    type: "text",
    inputMode: "numeric",
    autoComplete: "postal-code",
    maxLength: 6
  },
  aadhaar: {
    type: "text",
    inputMode: "numeric",
    maxLength: 12
  },
  pan: {
    type: "text",
    maxLength: 10
  },
  registrationNumber: {
    type: "text",
    maxLength: 14
  }
};

/** Types that render the show/hide password toggle. */
const TEXT_INPUT_PASSWORD_TYPES = ["password", "newPassword"];

/** Types whose value is reduced to digits on every change. */
const TEXT_INPUT_DIGIT_TYPES = ["phone", "number", "pincode", "aadhaar"];

// ---- TextInput.classes ----
/** Root stack classes. The size class sets size-dependent message styling. Internal. */
function getTextInputRootClassName(size, className) {
  return clsx("acko-text-input", `acko-text-input-${size}`, className);
}
/** Label text colour modifier (Figma: default, Active, Error, Disabled). Internal. */
function getTextInputLabelClassName({
  active,
  invalid,
  disabled
}) {
  return clsx("acko-text-input-label-text", disabled ? "acko-text-input-label-disabled" : invalid ? "acko-text-input-label-error" : active && "acko-text-input-label-active");
}
/** Field surface classes for size and state. Internal. */
function getTextInputWrapperClassName({
  size,
  focused,
  hasValue,
  invalid,
  success,
  disabled,
  readOnly,
  hasPlate,
  className
}) {
  return clsx("acko-text-input-wrapper", `acko-text-input-wrapper-${size}`, focused && !hasValue && !invalid && "acko-text-input-focused", focused && hasValue && !invalid && "acko-text-input-active", hasValue && "acko-text-input-filled", invalid && "acko-text-input-error", success && "acko-text-input-success", disabled && "acko-text-input-disabled", readOnly && "acko-text-input-readonly", hasPlate && "acko-text-input-has-plate", className);
}

/** Helper text colour modifier (default, error, success, disabled). Internal. */
function getTextInputHelperClassName({
  invalid,
  success,
  disabled
}) {
  return clsx("acko-text-input-helper-text", disabled ? "acko-text-input-helper-text-disabled" : invalid ? "acko-text-input-helper-text-error" : success && "acko-text-input-helper-text-success");
}

/** Character count classes; `atLimit` switches to the warning colour. Internal. */
function getTextInputCountClassName(atLimit) {
  return clsx("acko-text-input-char-count", atLimit && "acko-text-input-char-count-limit");
}

// ---- hooks/useTextInputValue ----
/**
 * Segments a raw registration number into the gaps of the physical plate.
 * Standard plates open with the state code (KA 01 AB 1234, DL 1 CAA 1234);
 * Bharat-series plates open with the two-digit year (22 BH 1234 AA).
 */
function formatRegistrationNumber(input) {
  const raw = input.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (!raw) return "";
  const isDigit = c => c >= "0" && c <= "9";
  const notDigit = c => !isDigit(c);
  let i = 0;
  const take = (test, max) => {
    const start = i;
    while (i < raw.length && i - start < max && test(raw[i])) i += 1;
    return raw.slice(start, i);
  };
  const segments = isDigit(raw[0]) ? [take(isDigit, 2), take(notDigit, 2), take(isDigit, 4), take(notDigit, 2)] : [take(notDigit, 2), take(isDigit, 2), take(notDigit, 3), take(isDigit, 4)];
  return segments.filter(Boolean).join(" ");
}

/** Applies the per-type formatter used on every change. */
function formatOnChange(inputType, value) {
  if (inputType && TEXT_INPUT_DIGIT_TYPES.includes(inputType)) return value.replace(/\D/g, "");
  if (inputType === "pan") return value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (inputType === "registrationNumber") return formatRegistrationNumber(value);
  return value;
}

/**
 * Focus state, controlled/uncontrolled value and the per-type formatters
 * (digits only, PAN, registration plate on change; email trim + lowercase on blur).
 */
function useTextInputValue({
  inputType,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur
}) {
  const [focused, setFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue == null ? "" : String(defaultValue));
  const isControlled = value != null;
  const rawValue = isControlled ? String(value) : uncontrolledValue;
  const handleChange = event => {
    const formatted = formatOnChange(inputType, event.currentTarget.value);
    if (!isControlled) {
      setUncontrolledValue(formatted);
      if (formatted !== event.currentTarget.value) {
        event.currentTarget.value = formatted;
      }
    }
    onChange?.(event);
  };
  const handleFocus = event => {
    setFocused(true);
    onFocus?.(event);
  };
  const handleBlur = event => {
    setFocused(false);
    if (inputType === "email") {
      const normalised = event.currentTarget.value.trim().toLowerCase();
      if (normalised !== event.currentTarget.value) {
        event.currentTarget.value = normalised;
        if (!isControlled) setUncontrolledValue(normalised);
      }
    }
    onBlur?.(event);
  };
  return {
    focused,
    rawValue,
    handleChange,
    handleFocus,
    handleBlur
  };
}

// ---- parts/TextInputPasswordToggle ----
const EyeOpenIcon = () => /*#__PURE__*/React.createElement("svg", {
  "aria-hidden": "true",
  fill: "none",
  viewBox: "0 0 20 20",
  xmlns: "http://www.w3.org/2000/svg"
}, /*#__PURE__*/React.createElement("path", {
  d: "M10 4C5.5 4 2 10 2 10s3.5 6 8 6 8-6 8-6-3.5-6-8-6Z",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinejoin: "round"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "10",
  cy: "10",
  r: "2.5",
  stroke: "currentColor",
  strokeWidth: "1.5"
}));
const EyeOffIcon = () => /*#__PURE__*/React.createElement("svg", {
  "aria-hidden": "true",
  fill: "none",
  viewBox: "0 0 20 20",
  xmlns: "http://www.w3.org/2000/svg"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 3l14 14M10 4C5.5 4 2 10 2 10s1.2 2 3.3 3.7M17.7 13.7C18.8 12 18 10 18 10s-3.5-6-8-6c-.9 0-1.7.1-2.5.4",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
/**
 * Show/hide button for `password` and `newPassword` inputs. Kept out of the
 * tab order so Tab moves between fields; the label announces the action.
 */
const TextInputPasswordToggle = forwardRef(({
  obscured,
  disabled,
  onToggle
}, ref) => /*#__PURE__*/React.createElement("button", {
  ref: ref,
  type: "button",
  className: "acko-text-input-password-toggle",
  "aria-label": obscured ? "Show password" : "Hide password",
  disabled: disabled,
  tabIndex: -1,
  onClick: onToggle
}, /*#__PURE__*/React.createElement("span", {
  "aria-hidden": "true",
  className: "acko-text-input-icon-right"
}, obscured ? /*#__PURE__*/React.createElement(EyeOffIcon, null) : /*#__PURE__*/React.createElement(EyeOpenIcon, null))));
TextInputPasswordToggle.displayName = "TextInputPasswordToggle";

// ---- TextInput ----
const defaultSuccessIcon = /*#__PURE__*/React.createElement("svg", {
  "aria-hidden": "true",
  fill: "none",
  viewBox: "0 0 20 20",
  xmlns: "http://www.w3.org/2000/svg"
}, /*#__PURE__*/React.createElement("path", {
  d: "M16.25 5.75 8.5 13.5 4.75 9.75",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "2"
}));

/**
 * Single-line text field — Figma Umbrella DS 2.0 → TextInput (7098:216):
 * 3 types × 3 sizes × 8 states. Label, surface, helper / error text and an
 * optional character count, wired for screen readers.
 *
 * The ref points to the root `<div>`. Styled by `@acko/css/text-input.css`,
 * which the app must import once.
 *
 * @example
 * <TextInput label="Full name" inputType="name" placeholder="As on PAN" />
 *
 * @example
 * <TextInput label="Mobile number" inputType="phone" errorText="Enter 10 digits" />
 *
 * @example
 * <TextInput label="Car number" inputType="registrationNumber" size="lg" />
 *
 * @see {@link TextInputProps} for every prop.
 */
const TextInput = forwardRef(({
  inputType,
  id,
  label,
  required = false,
  helperText,
  errorText,
  showCount = false,
  size = TEXT_INPUT_DEFAULTS.size,
  prefix,
  suffix,
  leftIcon,
  rightIcon,
  success = false,
  successIcon = defaultSuccessIcon,
  error = false,
  readOnly = false,
  disabled = false,
  className,
  wrapperClassName,
  inputClassName,
  defaultValue,
  value,
  maxLength,
  onChange,
  onFocus,
  onBlur,
  ...inputProps
}, ref) => {
  const generatedId = useId();
  const inputId = id ?? `acko-text-input-${generatedId}`;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const countId = `${inputId}-count`;
  const {
    focused,
    rawValue,
    handleChange,
    handleFocus,
    handleBlur
  } = useTextInputValue({
    inputType,
    value,
    defaultValue,
    onChange,
    onFocus,
    onBlur
  });
  const [obscured, setObscured] = useState(true);

  // Native attributes from inputType; explicit props win.
  const typeAttrs = TEXT_INPUT_TYPE_ATTRS[inputType ?? "text"];
  const isPassword = inputType != null && TEXT_INPUT_PASSWORD_TYPES.includes(inputType);
  const nativeType = isPassword ? obscured ? "password" : "text" : inputProps.type ?? typeAttrs.type;
  const inputMode = inputProps.inputMode ?? ("inputMode" in typeAttrs ? typeAttrs.inputMode : undefined);
  const autoComplete = inputProps.autoComplete ?? ("autoComplete" in typeAttrs ? typeAttrs.autoComplete : undefined);
  const effectiveMaxLength = maxLength ?? ("maxLength" in typeAttrs ? typeAttrs.maxLength : undefined);
  const hasValue = rawValue.length > 0;
  const invalid = error || Boolean(errorText);
  const showSuccess = success && !invalid;
  const countText = showCount && effectiveMaxLength != null ? `${rawValue.length}/${effectiveMaxLength}` : null;
  const describedBy = [invalid && errorText ? errorId : null, !errorText && helperText ? helperId : null, countText ? countId : null, inputProps["aria-describedby"]].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: getTextInputRootClassName(size, className)
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "acko-text-input-label",
    htmlFor: inputId
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: TEXT_INPUT_LABEL_STYLE[size],
    as: "span",
    className: getTextInputLabelClassName({
      active: focused && hasValue,
      invalid,
      disabled
    })
  }, label), required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-required",
    "aria-hidden": "true"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: getTextInputWrapperClassName({
      size,
      focused,
      hasValue,
      invalid,
      success: showSuccess,
      disabled,
      readOnly,
      hasPlate: inputType === "registrationNumber",
      className: wrapperClassName
    })
  }, inputType === "registrationNumber" ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-plate-badge",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-plate-emblem"
  }), /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-plate-ind"
  }, "IND")) : null, inputType === "phone" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-phone-prefix"
  }, "+91"), /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-phone-divider",
    "aria-hidden": "true"
  })) : null, prefix ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-prefix"
  }, prefix) : null, leftIcon ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-icon-left",
    "aria-hidden": "true"
  }, leftIcon) : null, /*#__PURE__*/React.createElement("input", _extends({}, inputProps, {
    id: inputId,
    className: clsx("acko-text-input-el", `acko-text-input-el-${size}`, inputClassName),
    type: nativeType,
    inputMode: inputMode,
    autoComplete: autoComplete,
    "aria-describedby": describedBy || undefined,
    "aria-invalid": invalid || undefined,
    "aria-required": required || undefined,
    defaultValue: defaultValue,
    disabled: disabled,
    maxLength: effectiveMaxLength,
    readOnly: readOnly,
    required: required,
    value: value,
    onBlur: handleBlur,
    onChange: handleChange,
    onFocus: handleFocus
  })), isPassword ? /*#__PURE__*/React.createElement(TextInputPasswordToggle, {
    obscured: obscured,
    disabled: disabled || readOnly,
    onToggle: () => setObscured(current => !current)
  }) : null, rightIcon ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-icon-right",
    "aria-hidden": "true"
  }, rightIcon) : null, suffix ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-suffix"
  }, suffix) : null, showSuccess ? /*#__PURE__*/React.createElement("span", {
    className: "acko-text-input-success-icon",
    "aria-hidden": "true"
  }, successIcon) : null), invalid && errorText || helperText || countText ? /*#__PURE__*/React.createElement("div", {
    className: "acko-text-input-helper-row"
  }, invalid && errorText ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: errorId,
    textStyle: TEXT_INPUT_MESSAGE_STYLE[size],
    as: "span",
    className: "acko-text-input-error-text",
    role: "alert"
  }, errorText) : helperText ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: helperId,
    textStyle: TEXT_INPUT_MESSAGE_STYLE[size],
    as: "span",
    className: getTextInputHelperClassName({
      invalid,
      success: showSuccess,
      disabled
    })
  }, helperText) : null, countText ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: countId,
    textStyle: TEXT_INPUT_MESSAGE_STYLE[size],
    align: "right",
    as: "span",
    className: getTextInputCountClassName(rawValue.length >= (effectiveMaxLength ?? Infinity))
  }, countText) : null) : null);
});
TextInput.displayName = "TextInput";
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
/* ACKO Design System — Breadcrumb
   Ported from @acko/breadcrumb (acko-design-system-react, v2_migration). Styling: css/components/breadcrumb.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Breadcrumb.types ----

// ---- Breadcrumb.constants ----
/** Figma Breadcrumb `Size` values (line 20 / 24 / 26px). */
const BREADCRUMB_SIZES = ["sm", "md", "lg"];

/** Values used when the matching prop is not passed. */
const BREADCRUMB_DEFAULTS = {
  size: "sm"
};
/** Link text style per size (Figma Body/MD, Body/LG, 18/26 Regular). LG line height set in CSS. */
const BREADCRUMB_LINK_STYLE = {
  sm: "body-md-regular",
  md: "body-lg-regular",
  lg: "label-xl-regular"
};

/** Current-page text style per size (same scale, Medium). LG line height set in CSS. */
const BREADCRUMB_CURRENT_STYLE = {
  sm: "body-md-medium",
  md: "body-lg-medium",
  lg: "label-xl-medium"
};

// ---- Breadcrumb.classes ----
/** Root classes; the size class sets the per-size custom properties. Internal. */
function getBreadcrumbClassName(size, className) {
  return clsx("acko-breadcrumb", `acko-breadcrumb-${size}`, className);
}

// ---- Breadcrumb ----
/** Figma separator: a slanted hairline, sized per size in CSS. */
function Separator() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "acko-breadcrumb-separator",
    viewBox: "0 0 6 14",
    preserveAspectRatio: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5.5",
    y1: "0.5",
    x2: "0.5",
    y2: "13.5",
    stroke: "currentColor",
    strokeLinecap: "round",
    vectorEffect: "non-scaling-stroke"
  }));
}

/**
 * Page location trail — Figma Umbrella DS 2.0 → Breadcrumb (7105:152):
 * 3 sizes × 2 states (Default, Link Hover). Parents are links; the last item
 * is the current page (`aria-current="page"`).
 *
 * Styled by `@acko/css/breadcrumb.css`, which the app must import once.
 *
 * @example
 * <Breadcrumb
 *   size="md"
 *   items={[
 *     { label: "Home", href: "/" },
 *     { label: "Car insurance", href: "/car" },
 *     { label: "Renew" },
 *   ]}
 * />
 *
 * @see {@link BreadcrumbProps} for every prop.
 */
const Breadcrumb = forwardRef(({
  items,
  size = BREADCRUMB_DEFAULTS.size,
  className
}, ref) => /*#__PURE__*/React.createElement("nav", {
  ref: ref,
  className: getBreadcrumbClassName(size, className),
  "aria-label": "Breadcrumb"
}, /*#__PURE__*/React.createElement("ol", {
  className: "acko-breadcrumb-list"
}, items.map((item, index) => {
  const isCurrent = index === items.length - 1;
  const label = /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: isCurrent ? BREADCRUMB_CURRENT_STYLE[size] : BREADCRUMB_LINK_STYLE[size],
    as: "span",
    className: "acko-breadcrumb-label"
  }, item.label);
  return /*#__PURE__*/React.createElement("li", {
    key: `${index}-${item.label}`,
    className: "acko-breadcrumb-item"
  }, isCurrent ? /*#__PURE__*/React.createElement("span", {
    className: "acko-breadcrumb-current",
    "aria-current": "page"
  }, label) : item.href ? /*#__PURE__*/React.createElement("a", {
    className: "acko-breadcrumb-link",
    href: item.href
  }, label) : /*#__PURE__*/React.createElement("span", {
    className: "acko-breadcrumb-link"
  }, label), isCurrent ? null : /*#__PURE__*/React.createElement(Separator, null));
}))));
Breadcrumb.displayName = "Breadcrumb";
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/pickers/Calendar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Calendar
   Ported from @acko/calendar (acko-design-system-react, v2_migration). Styling: css/components/calendar.css via styles.css */
const {
  useMemo,
  useState,
  useEffect,
  useRef,
  useSyncExternalStore,
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Calendar.types ----

// ---- Calendar.constants ----
/** Figma Calendar `Variant` (Umbrella DS 2.0, node 7273:163). */
const CALENDAR_VARIANTS = ["single", "range", "multi"];

/** Figma "Day → Month → Year" views (11344:876): the same card, swapped content. */
const CALENDAR_VIEWS = ["day", "month", "year"];

/** Years shown per page in the year view (Figma: 2020 – 2031). */
const CALENDAR_YEAR_PAGE_SIZE = 12;

/** Values used when props are not passed. */
const CALENDAR_DEFAULTS = {
  variant: "single",
  view: "day",
  locale: "en-IN",
  showToday: true
};

// ---- Calendar.classes ----
/** Day cell: the column carries the range band; the inner circle carries today / selected. */
function getCalendarDayClassName({
  outside,
  today,
  selected,
  disabled,
  range
}) {
  return clsx("acko-cal-day", outside && "acko-cal-day-outside", today && "acko-cal-day-today", selected && "acko-cal-day-selected", disabled && "acko-cal-day-disabled", range && `acko-cal-day-range-${range}`);
}
function getCalendarPickerCellClassName(selected) {
  return clsx("acko-cal-picker-cell", selected && "acko-cal-picker-cell-selected");
}

// ---- DateInput.types ----

// ---- DateInput.constants ----
/** Figma Date entry fields (11271:564): a plain date, or a date of birth. */
const DATE_INPUT_MODES = ["date", "dob"];

/** Typed format and its placeholder / helper text. */
const DATE_INPUT_FORMAT = "DD/MM/YYYY";

/** Values and copy used when props are not passed (Figma text). */
const DATE_INPUT_DEFAULTS = {
  mode: "date",
  minAge: 18,
  invalidDateText: "Enter a valid date",
  outOfRangeText: "Choose a date in the allowed range",
  minAgeText: minAge => `You must be ${minAge} or older`,
  pickerTitle: "Select date",
  confirmLabel: "Confirm",
  cancelLabel: "Cancel",
  openPickerLabel: "Open calendar"
};

/** Below this width the picker opens as a bottom sheet (Figma "Mobile — Single date"). */
const DATE_INPUT_SHEET_QUERY = "(max-width: 767px)";

// ---- hooks/useCalendarGrid ----
/* ------------------------------------------------------------------ */
/* Date math (local time, day precision)                               */
/* ------------------------------------------------------------------ */

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}
function addDays(date, amount) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}
function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}
function dayKey(date) {
  return startOfDay(date).getTime();
}
function sameDay(a, b) {
  return a != null && b != null && dayKey(a) === dayKey(b);
}
function sameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

/** First year of the year-view page opened for `year`: its decade (2026 → 2020–2031, as in Figma). */
function yearPageStart(year) {
  return Math.floor(year / 10) * 10;
}

/** True when `date` is outside min/max or listed in `disabled`. */
function isDayDisabled(date, minDate, maxDate, disabled) {
  const key = dayKey(date);
  if (minDate && key < dayKey(minDate)) return true;
  if (maxDate && key > dayKey(maxDate)) return true;
  return disabled?.has(key) ?? false;
}

/** DD/MM/YYYY, the Figma date-field format. */
function formatDayMonthYear(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

/** Parses a complete DD/MM/YYYY string; `null` for impossible dates (31/02/2026). */
function parseDayMonthYear(text) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

/* ------------------------------------------------------------------ */
/* Grid                                                                */
/* ------------------------------------------------------------------ */

/**
 * Six Sunday-first weeks around `month` (Figma shows leading / trailing days muted),
 * plus localised weekday, month and title labels.
 */
function useCalendarGrid(month, locale) {
  const weeks = useMemo(() => {
    const first = startOfMonth(month);
    const gridStart = addDays(first, -first.getDay());
    return Array.from({
      length: 6
    }, (_, week) => Array.from({
      length: 7
    }, (_, day) => addDays(gridStart, week * 7 + day)));
  }, [month]);
  const labels = useMemo(() => {
    const weekday = new Intl.DateTimeFormat(locale, {
      weekday: "short"
    });
    const monthShort = new Intl.DateTimeFormat(locale, {
      month: "short"
    });
    return {
      weekdays: Array.from({
        length: 7
      }, (_, index) => weekday.format(new Date(2024, 0, 7 + index))),
      months: Array.from({
        length: 12
      }, (_, index) => monthShort.format(new Date(2024, index, 1))),
      monthTitle: new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric"
      }),
      dayLabel: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    };
  }, [locale]);
  return {
    weeks,
    ...labels
  };
}

// ---- hooks/useCalendarSelection ----
/** Where a day sits in the range band: an endpoint, inside, or not in it. */

function isRange(value) {
  return value != null && !(value instanceof Date) && !Array.isArray(value);
}

/**
 * Selection for all three variants, controlled or uncontrolled. Range picking is
 * two taps (start, then end); the band previews under the pointer after the first.
 */
function useCalendarSelection(props) {
  const controlled = props.value !== undefined;
  const [internal, setInternal] = useState(undefined);
  const [hover, setHover] = useState(null);
  const value = controlled ? props.value : internal;
  const commit = next => {
    if (!controlled) setInternal(next);
    // The union is narrowed per variant below; each branch passes its own shape.
    props.onChange?.(next);
  };
  const select = date => {
    const day = startOfDay(date);
    if (props.variant === "multi") {
      const current = Array.isArray(value) ? value : [];
      commit(current.some(d => sameDay(d, day)) ? current.filter(d => !sameDay(d, day)) : [...current, day]);
    } else if (props.variant === "range") {
      const range = isRange(value) ? value : null;
      if (!range || range.end || dayKey(day) < dayKey(range.start)) {
        commit({
          start: day
        });
      } else {
        commit({
          start: range.start,
          end: day
        });
        setHover(null);
      }
    } else {
      commit(day);
    }
  };
  const isSelected = date => {
    if (Array.isArray(value)) return value.some(d => sameDay(d, date));
    if (value instanceof Date) return sameDay(value, date);
    return false;
  };
  const rangeRole = date => {
    if (props.variant !== "range" || !isRange(value)) return null;
    const {
      start
    } = value;
    // While only the start is set, preview the band up to the hovered day.
    const end = value.end ?? (hover && dayKey(hover) > dayKey(start) ? hover : undefined);
    if (sameDay(date, start)) return end && !sameDay(start, end) ? "start" : null;
    if (!end) return null;
    if (sameDay(date, end)) return "end";
    const key = dayKey(date);
    return key > dayKey(start) && key < dayKey(end) ? "middle" : null;
  };

  /** Endpoints render as selected circles. */
  const isEndpoint = date => props.variant === "range" && isRange(value) && (sameDay(date, value.start) || sameDay(date, value.end));

  /** A date to open the calendar on. */
  const anchor = value instanceof Date ? value : Array.isArray(value) ? value[0] : isRange(value) ? value.start : undefined;
  return {
    select,
    isSelected,
    isEndpoint,
    rangeRole,
    setHover,
    anchor
  };
}

// ---- hooks/useDateInputPicker ----
function subscribe(onChange) {
  const query = window.matchMedia(DATE_INPUT_SHEET_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Open / close for the picker. On small screens it is a bottom sheet (the Drawer
 * handles Escape and the scrim); otherwise a popover that closes on Escape or an
 * outside press and returns focus to the calendar button.
 */
function useDateInputPicker() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const sheet = useSyncExternalStore(subscribe, () => window.matchMedia(DATE_INPUT_SHEET_QUERY).matches, () => false);
  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };
  useEffect(() => {
    if (!open || sheet) return undefined;
    const onPointerDown = event => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = event => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, sheet]);
  return {
    open,
    sheet,
    rootRef,
    triggerRef,
    toggle: () => setOpen(o => !o),
    close
  };
}

// ---- hooks/useDateInputText ----
/** Digits → DD/MM/YYYY with slashes inserted as you type. */
function maskDigits(digits) {
  const d = digits.slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}
/** Why a complete string is not an acceptable date. */
function check(text, limits) {
  const date = parseDayMonthYear(text);
  if (!date) return {
    date: null,
    problem: "invalid"
  };
  const key = dayKey(date);
  if (limits.minDate && key < dayKey(limits.minDate) || limits.maxDate && key > dayKey(limits.maxDate)) {
    return {
      date: null,
      problem: "range"
    };
  }
  if (limits.latestBirthDate && key > dayKey(limits.latestBirthDate)) return {
    date: null,
    problem: "age"
  };
  return {
    date,
    problem: null
  };
}
/**
 * Typed DD/MM/YYYY entry: masks digits, validates complete dates against the limits,
 * emits a `Date` (or `null`) only when validity changes, and stays in sync with a
 * controlled `value` and with dates picked from the calendar.
 */
function useDateInputText({
  value,
  defaultValue,
  onChange,
  ...limits
}) {
  const [text, setText] = useState(() => {
    const initial = value ?? defaultValue;
    return initial ? formatDayMonthYear(initial) : "";
  });
  const [touched, setTouched] = useState(false);
  const emitted = useRef(value ?? defaultValue ?? null);

  // Controlled value changed from outside: show it unless the text already means it.
  useEffect(() => {
    if (value === undefined) return;
    emitted.current = value;
    setText(current => {
      const parsed = parseDayMonthYear(current);
      if (value == null) return parsed ? "" : current;
      return sameDay(parsed, value) ? current : formatDayMonthYear(value);
    });
  }, [value ? dayKey(value) : value]); // eslint-disable-line react-hooks/exhaustive-deps

  const emit = date => {
    if (sameDay(date, emitted.current) || date == null && emitted.current == null) return;
    emitted.current = date;
    onChange?.(date);
  };
  const update = nextText => {
    setText(nextText);
    emit(nextText.length === 10 ? check(nextText, limits).date : null);
  };
  const handleChange = event => {
    const raw = event.currentTarget.value;
    let digits = raw.replace(/\D/g, "");
    // Backspace over a slash removes the digit before it.
    if (raw.length < text.length && digits === text.replace(/\D/g, "")) digits = digits.slice(0, -1);
    update(maskDigits(digits));
  };

  /** A date picked in the calendar. */
  const pick = date => {
    setTouched(true);
    update(formatDayMonthYear(date));
  };
  const complete = text.length === 10;
  const problem = text.length === 0 ? null : complete ? check(text, limits).problem : touched ? "invalid" : null;
  return {
    text,
    problem,
    handleChange,
    handleBlur: () => setTouched(true),
    pick
  };
}

// ---- parts/CalendarHeader ----
/** Figma calendar Header: prev · title ▾ · spacer · Today · next. */
function CalendarHeader({
  title,
  onTitleClick,
  titleLabel,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  previousDisabled,
  nextDisabled,
  onToday
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-cal-header"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-cal-nav",
    "aria-label": previousLabel,
    disabled: previousDisabled,
    onClick: onPrevious
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 19.5 7.5 12 15 4.5",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), onTitleClick ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-cal-title",
    "aria-label": titleLabel,
    onClick: onTitleClick
  }, /*#__PURE__*/React.createElement("span", {
    "aria-live": "polite"
  }, title), /*#__PURE__*/React.createElement("svg", {
    className: "acko-cal-caret",
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13 6 8 11 3 6",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))) : /*#__PURE__*/React.createElement("span", {
    className: "acko-cal-title",
    "aria-live": "polite"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "acko-cal-spacer"
  }), onToday ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-cal-today",
    onClick: onToday
  }, "Today") : null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "acko-cal-nav",
    "aria-label": nextLabel,
    disabled: nextDisabled,
    onClick: onNext
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 4.5 16.5 12 9 19.5",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))));
}

// ---- parts/CalendarDayGrid ----
const KEY_STEP = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7
};

/**
 * Figma DayLabels + Weeks. Arrow keys move by day / week, PageUp / PageDown by
 * month, Home / End to the week's ends; Enter / Space picks.
 */
function CalendarDayGrid({
  month,
  weeks,
  weekdays,
  gridLabel,
  focusedDate,
  onFocusDate,
  formatDayLabel,
  isSelected,
  isEndpoint,
  rangeRole,
  isDisabled,
  onSelect,
  onHover
}) {
  const gridRef = useRef(null);
  const today = new Date();

  // Keep DOM focus on the roving tab stop while the user navigates by keyboard.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid?.contains(document.activeElement)) return;
    grid.querySelector(`[data-day="${dayKey(focusedDate)}"]`)?.focus();
  }, [focusedDate]);
  const handleKeyDown = event => {
    let next = null;
    if (event.key in KEY_STEP) next = addDays(focusedDate, KEY_STEP[event.key]);else if (event.key === "PageUp" || event.key === "PageDown") {
      const shift = event.key === "PageUp" ? -1 : 1;
      next = new Date(focusedDate.getFullYear(), focusedDate.getMonth() + shift, focusedDate.getDate());
    } else if (event.key === "Home") next = addDays(focusedDate, -focusedDate.getDay());else if (event.key === "End") next = addDays(focusedDate, 6 - focusedDate.getDay());
    if (!next) return;
    event.preventDefault();
    onFocusDate(next);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "acko-cal-weekdays",
    "aria-hidden": "true"
  }, weekdays.map(weekday => /*#__PURE__*/React.createElement("span", {
    key: weekday,
    className: "acko-cal-weekday"
  }, weekday))), /*#__PURE__*/React.createElement("div", {
    ref: gridRef,
    className: "acko-cal-weeks",
    role: "grid",
    "aria-label": gridLabel,
    onKeyDown: handleKeyDown,
    onMouseLeave: () => onHover(null)
  }, weeks.map(week => /*#__PURE__*/React.createElement("div", {
    key: dayKey(week[0]),
    className: "acko-cal-week",
    role: "row"
  }, week.map(date => {
    const outside = !sameMonth(date, month);
    const disabled = isDisabled(date);
    const selected = isSelected(date) || isEndpoint(date);
    return /*#__PURE__*/React.createElement("div", {
      key: dayKey(date),
      role: "gridcell",
      "aria-selected": selected,
      className: getCalendarDayClassName({
        outside,
        today: sameDay(date, today),
        selected,
        disabled,
        range: rangeRole(date)
      })
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "acko-cal-day-button",
      "data-day": dayKey(date),
      tabIndex: sameDay(date, focusedDate) ? 0 : -1,
      "aria-label": formatDayLabel(date),
      "aria-current": sameDay(date, today) ? "date" : undefined,
      "aria-disabled": disabled || undefined,
      onClick: () => {
        onFocusDate(date);
        if (!disabled) onSelect(date);
      },
      onMouseEnter: () => onHover(date)
    }, date.getDate()));
  })))));
}

// ---- parts/CalendarPickerGrid ----
/** Figma Month / Year view grid: 3 columns × 4 rows, selected item in a pill. */
function CalendarPickerGrid({
  items,
  label,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "acko-cal-picker",
    role: "group",
    "aria-label": label
  }, items.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.key,
    type: "button",
    className: getCalendarPickerCellClassName(item.selected),
    "aria-pressed": item.selected,
    disabled: item.disabled,
    onClick: () => onSelect(item.key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-cal-picker-label"
  }, item.label))));
}

// ---- Calendar ----
/**
 * Month calendar card for picking a date, a range, or several dates.
 *
 * Figma: Umbrella DS 2.0 → Calendar (7273:163) — `Variant` Single / Range / Multi;
 * Day → Month → Year views swap inside the same card (11344:876). For a form
 * field that opens it, use {@link DateInput}.
 *
 * @example
 * <Calendar value={date} onChange={setDate} />
 * <Calendar variant="range" value={range} onChange={setRange} minDate={new Date()} />
 */
const Calendar = forwardRef(function Calendar(props, ref) {
  const {
    variant: _variant,
    value: _value,
    onChange: _onChange,
    minDate,
    maxDate,
    disabledDates,
    locale = CALENDAR_DEFAULTS.locale,
    defaultView = CALENDAR_DEFAULTS.view,
    defaultMonth,
    showToday = CALENDAR_DEFAULTS.showToday,
    className,
    ...rest
  } = props;
  const selection = useCalendarSelection(props);
  const [view, setView] = useState(defaultView);
  const [yearPage, setYearPage] = useState(null);
  const [focusedDate, setFocusedDate] = useState(() => startOfDay(selection.anchor ?? defaultMonth ?? maxDate ?? new Date()));
  const month = startOfMonth(focusedDate);
  const {
    weeks,
    weekdays,
    months,
    monthTitle,
    dayLabel
  } = useCalendarGrid(month, locale);
  const disabledKeys = useMemo(() => new Set((disabledDates ?? []).map(dayKey)), [disabledDates]);
  const isDisabled = date => isDayDisabled(date, minDate, maxDate, disabledKeys);

  /** Moves the visible month (keeps the day where possible). */
  const showMonth = next => {
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    setFocusedDate(new Date(next.getFullYear(), next.getMonth(), Math.min(focusedDate.getDate(), lastDay)));
  };
  const year = month.getFullYear();
  // The year page stays put while paging (±12), starting at the decade it opened on.
  const pageStart = yearPage ?? yearPageStart(year);
  const minYear = minDate?.getFullYear();
  const maxYear = maxDate?.getFullYear();
  let header;
  let body;
  if (view === "day") {
    header = /*#__PURE__*/React.createElement(CalendarHeader, {
      title: monthTitle.format(month),
      titleLabel: `${monthTitle.format(month)}, choose month`,
      onTitleClick: () => setView("month"),
      previousLabel: "Previous month",
      nextLabel: "Next month",
      previousDisabled: minDate != null && !(month > startOfMonth(minDate)),
      nextDisabled: maxDate != null && !(month < startOfMonth(maxDate)),
      onPrevious: () => showMonth(addMonths(month, -1)),
      onNext: () => showMonth(addMonths(month, 1)),
      onToday: showToday ? () => setFocusedDate(startOfDay(new Date())) : undefined
    });
    body = /*#__PURE__*/React.createElement(CalendarDayGrid, {
      month: month,
      weeks: weeks,
      weekdays: weekdays,
      gridLabel: monthTitle.format(month),
      focusedDate: focusedDate,
      onFocusDate: date => setFocusedDate(startOfDay(date)),
      formatDayLabel: date => dayLabel.format(date),
      isSelected: selection.isSelected,
      isEndpoint: selection.isEndpoint,
      rangeRole: selection.rangeRole,
      isDisabled: isDisabled,
      onSelect: selection.select,
      onHover: selection.setHover
    });
  } else if (view === "month") {
    header = /*#__PURE__*/React.createElement(CalendarHeader, {
      title: String(year),
      titleLabel: `${year}, choose year`,
      onTitleClick: () => {
        setYearPage(yearPageStart(year));
        setView("year");
      },
      previousLabel: "Previous year",
      nextLabel: "Next year",
      previousDisabled: minYear != null && year <= minYear,
      nextDisabled: maxYear != null && year >= maxYear,
      onPrevious: () => showMonth(new Date(year - 1, month.getMonth(), 1)),
      onNext: () => showMonth(new Date(year + 1, month.getMonth(), 1))
    });
    body = /*#__PURE__*/React.createElement(CalendarPickerGrid, {
      label: `Months of ${year}`,
      items: months.map((label, index) => {
        const first = new Date(year, index, 1);
        const last = new Date(year, index + 1, 0);
        return {
          key: index,
          label,
          selected: sameMonth(first, month),
          disabled: minDate != null && last < startOfDay(minDate) || maxDate != null && first > maxDate
        };
      }),
      onSelect: index => {
        showMonth(new Date(year, index, 1));
        setView("day");
      }
    });
  } else {
    header = /*#__PURE__*/React.createElement(CalendarHeader, {
      title: `${pageStart} – ${pageStart + CALENDAR_YEAR_PAGE_SIZE - 1}`,
      previousLabel: "Previous years",
      nextLabel: "Next years",
      previousDisabled: minYear != null && pageStart <= minYear,
      nextDisabled: maxYear != null && pageStart + CALENDAR_YEAR_PAGE_SIZE - 1 >= maxYear,
      onPrevious: () => setYearPage(pageStart - CALENDAR_YEAR_PAGE_SIZE),
      onNext: () => setYearPage(pageStart + CALENDAR_YEAR_PAGE_SIZE)
    });
    body = /*#__PURE__*/React.createElement(CalendarPickerGrid, {
      label: `Years ${pageStart} to ${pageStart + CALENDAR_YEAR_PAGE_SIZE - 1}`,
      items: Array.from({
        length: CALENDAR_YEAR_PAGE_SIZE
      }, (_, index) => {
        const y = pageStart + index;
        return {
          key: y,
          label: String(y),
          selected: y === year,
          disabled: minYear != null && y < minYear || maxYear != null && y > maxYear
        };
      }),
      onSelect: y => {
        showMonth(new Date(y, month.getMonth(), 1));
        setYearPage(null);
        setView("month");
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: clsx("acko-cal", `acko-cal-view-${view}`, className)
  }, rest), header, body);
});

// ---- DateInput ----
/**
 * Date field: type DD/MM/YYYY, or tap the calendar button to pick. On small screens
 * the calendar opens in a bottom sheet with Confirm / Cancel; otherwise in a popover.
 *
 * Figma: Umbrella DS 2.0 → Date input (11267:529) and DOB field (11270:585) —
 * `State` Default, Filled, Error, Disabled; bottom sheet 11344:1078.
 * `mode="dob"` opens on the year list, caps at today and checks `minAge`.
 *
 * @example
 * <DateInput label="Policy start date" value={start} onChange={setStart} minDate={new Date()} />
 * <DateInput mode="dob" label="Date of Birth" value={dob} onChange={setDob} />
 */
const DateInput = forwardRef(function DateInput({
  value,
  defaultValue,
  onChange,
  mode = DATE_INPUT_DEFAULTS.mode,
  minDate,
  maxDate,
  disabledDates,
  minAge = DATE_INPUT_DEFAULTS.minAge,
  locale,
  label,
  helperText = DATE_INPUT_FORMAT,
  errorText,
  error,
  disabled,
  readOnly,
  placeholder = DATE_INPUT_FORMAT,
  invalidDateText = DATE_INPUT_DEFAULTS.invalidDateText,
  outOfRangeText = DATE_INPUT_DEFAULTS.outOfRangeText,
  minAgeText = DATE_INPUT_DEFAULTS.minAgeText(minAge),
  pickerTitle,
  confirmLabel = DATE_INPUT_DEFAULTS.confirmLabel,
  cancelLabel = DATE_INPUT_DEFAULTS.cancelLabel,
  openPickerLabel = DATE_INPUT_DEFAULTS.openPickerLabel,
  onBlur,
  className,
  ...rest
}, ref) {
  const dob = mode === "dob";
  const today = startOfDay(new Date());
  const latestBirthDate = dob ? new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate()) : undefined;
  const effectiveMax = dob && (!maxDate || maxDate > today) ? today : maxDate;
  const entry = useDateInputText({
    value,
    defaultValue,
    onChange,
    minDate,
    maxDate: effectiveMax,
    latestBirthDate
  });
  const picker = useDateInputPicker();
  const [draft, setDraft] = useState(null);
  const typedDate = parseDayMonthYear(entry.text);
  const problemText = entry.problem === "invalid" ? invalidDateText : entry.problem === "range" ? outOfRangeText : entry.problem === "age" ? minAgeText : undefined;
  const calendarProps = {
    value: picker.sheet ? draft : typedDate,
    minDate,
    maxDate: effectiveMax,
    disabledDates,
    locale,
    defaultView: dob ? "year" : "day",
    defaultMonth: dob ? latestBirthDate : undefined,
    showToday: !dob
  };
  const openPicker = () => {
    setDraft(typedDate);
    picker.toggle();
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: picker.rootRef,
    className: clsx("acko-date-input", className)
  }, /*#__PURE__*/React.createElement(__ds_scope.TextInput, _extends({
    ref: ref
  }, rest, {
    size: "md",
    label: label,
    placeholder: placeholder,
    helperText: helperText,
    errorText: errorText ?? problemText,
    error: error,
    disabled: disabled,
    readOnly: readOnly,
    value: entry.text,
    onChange: entry.handleChange,
    onBlur: event => {
      entry.handleBlur();
      onBlur?.(event);
    },
    inputMode: "numeric",
    maxLength: 10,
    autoComplete: dob ? "bday" : "off",
    suffix: /*#__PURE__*/React.createElement("button", {
      ref: picker.triggerRef,
      type: "button",
      className: "acko-date-input-trigger",
      "aria-label": openPickerLabel,
      "aria-haspopup": "dialog",
      "aria-expanded": picker.open,
      disabled: disabled || readOnly,
      onClick: openPicker
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 20 20",
      fill: "none",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M6.25 2.5v2.5m7.5-2.5v2.5M3.125 7.5h13.75M4.375 3.75h11.25c.69 0 1.25.56 1.25 1.25v11.25c0 .69-.56 1.25-1.25 1.25H4.375c-.69 0-1.25-.56-1.25-1.25V5c0-.69.56-1.25 1.25-1.25Z",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })))
  })), picker.open && !picker.sheet ? /*#__PURE__*/React.createElement("div", {
    className: "acko-date-input-popover",
    role: "dialog",
    "aria-label": pickerTitle ?? label ?? DATE_INPUT_DEFAULTS.pickerTitle
  }, /*#__PURE__*/React.createElement(Calendar, _extends({}, calendarProps, {
    onChange: date => {
      entry.pick(date);
      picker.close();
    }
  }))) : null, /*#__PURE__*/React.createElement(__ds_scope.Drawer, {
    open: picker.open && picker.sheet,
    side: "bottom",
    size: "lg",
    title: pickerTitle ?? label ?? DATE_INPUT_DEFAULTS.pickerTitle,
    onClose: () => picker.close(),
    bodyClassName: "acko-date-input-sheet-body",
    footer: /*#__PURE__*/React.createElement("div", {
      className: "acko-date-input-sheet-footer"
    }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "primary",
      size: "md",
      fullWidth: true,
      disabled: !draft,
      onClick: () => {
        if (draft) entry.pick(draft);
        picker.close();
      }
    }, confirmLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "secondary",
      size: "md",
      fullWidth: true,
      onClick: () => picker.close()
    }, cancelLabel))
  }, picker.open && picker.sheet ? /*#__PURE__*/React.createElement(Calendar, _extends({}, calendarProps, {
    className: "acko-cal-sheet",
    onChange: date => setDraft(date)
  })) : null));
});
Object.assign(__ds_scope, { Calendar, DateInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pickers/Calendar.jsx", error: String((e && e.message) || e) }); }

// components/pickers/Dropdown.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Dropdown
   Ported from @acko/dropdown (acko-design-system-react, v2_migration). Styling: css/components/dropdown.css via styles.css */
const {
  useEffect,
  useState,
  useCallback,
  useLayoutEffect,
  useRef,
  forwardRef,
  useId
} = React;
const createPortal = (...args) => window.ReactDOM.createPortal(...args);
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Dropdown.types ----

// ---- Dropdown.constants ----
/** Figma Dropdown `Size` values (field 40 / 48 / 56px). */
const DROPDOWN_SIZES = ["sm", "md", "lg"];

/** Figma Dropdown Option Row `Type`: one value, or several with checkboxes. */
const DROPDOWN_VARIANTS = ["single", "multi"];

/** Values used when the matching prop is not passed. */
const DROPDOWN_DEFAULTS = {
  size: "md",
  variant: "single",
  placeholder: "Select option"
};
/** Label style per size (Figma Body/MD/Medium · Body/MD/Medium · Body/LG/Medium). */
const DROPDOWN_LABEL_STYLE = {
  sm: "body-md-medium",
  md: "body-md-medium",
  lg: "body-lg-medium"
};

/** Value / placeholder style per size (14/20 · 16/24 · 18/26 — LG line height set in CSS). */
const DROPDOWN_VALUE_STYLE = {
  sm: "body-md-regular",
  md: "body-lg-regular",
  lg: "label-xl-regular"
};

/** Helper / error style per size (12/16 · 12/16 · 14/18 — LG line height set in CSS). */
const DROPDOWN_MESSAGE_STYLE = {
  sm: "helper-sm-regular",
  md: "helper-sm-regular",
  lg: "body-md-regular"
};

/** Option row text style (Figma Dropdown Option Row: Body/MD/Regular, 40px row). */
const DROPDOWN_OPTION_STYLE = "body-md-regular";

/** Floating menu geometry used to decide whether it opens up or down. */
const DROPDOWN_MENU_METRICS = {
  /** Space between the field and the menu. */
  gap: 12,
  /** Option row height (Figma 40px). */
  rowHeight: 40,
  /** Menu vertical padding (top + bottom). */
  padding: 16,
  /** Menu max height; longer lists scroll. */
  maxHeight: 280
};

/** Viewports that get the bottom sheet instead of the floating menu. */
const DROPDOWN_SHEET_MEDIA = ["(pointer: coarse)", "(max-width: 767px)"];

// ---- Dropdown.classes ----
/** Root classes; the size class sets size-dependent message styling. Internal. */
function getDropdownClassName({
  size,
  open,
  disabled,
  className
}) {
  return clsx("acko-dropdown", `acko-dropdown-${size}`, open && "acko-dropdown-open", disabled && "acko-dropdown-disabled", className);
}

/** Label colour modifier (Figma: default, Focused/Active, Error, Disabled). Internal. */
function getDropdownLabelClassName({
  open,
  invalid,
  disabled
}) {
  return clsx("acko-dropdown-label", disabled ? "acko-dropdown-label-disabled" : invalid ? "acko-dropdown-label-error" : open && "acko-dropdown-label-active");
}

/** Field (trigger) classes for size and state. Internal. */
function getDropdownTriggerClassName({
  size,
  open,
  invalid,
  success,
  filled
}) {
  return clsx("acko-dropdown-trigger", `acko-dropdown-trigger-${size}`, open && "acko-dropdown-trigger-open", invalid && "acko-dropdown-trigger-error", success && "acko-dropdown-trigger-success", filled && "acko-dropdown-trigger-filled");
}

/** Helper text colour modifier (default, error, success, disabled). Internal. */
function getDropdownHelperClassName({
  invalid,
  success,
  disabled
}) {
  return clsx("acko-dropdown-helper-text", disabled ? "acko-dropdown-helper-text-disabled" : invalid ? "acko-dropdown-helper-text-error" : success && "acko-dropdown-helper-text-success");
}

/** Option row classes (Figma Dropdown Option Row). Internal. */
function getDropdownOptionClassName({
  multi,
  selected,
  disabled,
  focused
}) {
  return clsx("acko-dropdown-option", multi && "acko-dropdown-option-multi", selected && "acko-dropdown-option-selected", disabled && "acko-dropdown-option-disabled", focused && "acko-dropdown-option-focused");
}

// ---- hooks/usePrefersSheet ----
function matches() {
  if (typeof window === "undefined") return false;
  return DROPDOWN_SHEET_MEDIA.some(query => window.matchMedia(query).matches);
}

/**
 * True on touch devices and narrow viewports, where the menu opens as a
 * bottom sheet instead of a floating panel. Updates live.
 */
function usePrefersSheet() {
  const [prefersSheet, setPrefersSheet] = useState(matches);
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const queries = DROPDOWN_SHEET_MEDIA.map(query => window.matchMedia(query));
    const update = () => setPrefersSheet(queries.some(query => query.matches));
    update();
    queries.forEach(query => query.addEventListener("change", update));
    return () => queries.forEach(query => query.removeEventListener("change", update));
  }, []);
  return prefersSheet;
}

// ---- hooks/useFloatingMenu ----
// Layout effect in the browser (measure before paint); plain effect on the server (no SSR warning).
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
/**
 * Fixed-position style for the portalled menu: below the field, or above it
 * when there is not enough room. Re-measures on resize; closes on outside scroll.
 */
function useFloatingMenu({
  active,
  triggerRef,
  menuRef,
  optionCount,
  onScrollAway
}) {
  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    openUpward: false
  });
  // Latest callback without re-subscribing listeners every render.
  const onScrollAwayRef = useRef(onScrollAway);
  onScrollAwayRef.current = onScrollAway;
  const measure = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const {
      gap,
      rowHeight,
      padding,
      maxHeight
    } = DROPDOWN_MENU_METRICS;
    const rect = trigger.getBoundingClientRect();
    const menuHeight = Math.min(optionCount * rowHeight + padding, maxHeight);
    const openUpward = window.innerHeight - rect.bottom - gap < menuHeight && rect.top > menuHeight + gap;
    setPosition({
      top: openUpward ? rect.top - gap : rect.bottom + gap,
      left: rect.left,
      width: rect.width,
      openUpward
    });
  }, [triggerRef, optionCount]);
  useIsomorphicLayoutEffect(() => {
    if (!active) return undefined;
    measure();
    const handleScroll = event => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return;
      onScrollAwayRef.current();
    };
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [active, measure, menuRef]);
  const style = {
    position: "fixed",
    top: position.top,
    left: position.left,
    width: position.width,
    transform: position.openUpward ? "translateY(-100%)" : undefined
  };
  return style;
}

// ---- hooks/useDropdownNavigation ----
function enabledIndexes(options) {
  return options.flatMap((option, index) => option.disabled ? [] : [index]);
}
function initialIndex(options, selected) {
  const selectedIndex = selected ? options.findIndex(o => o.value === selected && !o.disabled) : -1;
  if (selectedIndex >= 0) return selectedIndex;
  const first = options.findIndex(o => !o.disabled);
  return first >= 0 ? first : 0;
}
function step(indexes, current, delta) {
  if (indexes.length === 0) return current;
  const position = indexes.indexOf(current);
  return indexes[position === -1 ? 0 : (position + delta + indexes.length) % indexes.length] ?? current;
}
/**
 * Open state and listbox keyboard model (WAI-ARIA select-only combobox):
 * ↓ / ↑ open and move, Home / End jump, Enter / Space select, Esc closes.
 * The highlighted option is exposed via `focusedIndex` for aria-activedescendant.
 */
function useDropdownNavigation({
  options,
  multi,
  selectedValue,
  disabled,
  defaultOpen,
  onSelect
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [focusedIndex, setFocusedIndex] = useState(() => initialIndex(options, multi ? undefined : selectedValue));
  const [keyboardActive, setKeyboardActive] = useState(false);
  const open = fromKeyboard => {
    if (disabled) return;
    setIsOpen(true);
    setFocusedIndex(initialIndex(options, multi ? undefined : selectedValue));
    setKeyboardActive(fromKeyboard);
  };

  // Stable identity: effects in the component and useFloatingMenu depend on it.
  const close = useCallback(() => {
    setIsOpen(false);
    setKeyboardActive(false);
  }, []);
  const toggle = () => isOpen ? close() : open(false);
  const move = next => {
    setKeyboardActive(true);
    setFocusedIndex(next);
  };
  const onKeyDown = event => {
    if (disabled) return;
    const indexes = enabledIndexes(options);
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) open(true);else move(current => step(indexes, current, event.key === "ArrowDown" ? 1 : -1));
        break;
      case "Home":
      case "End":
        if (isOpen) {
          event.preventDefault();
          move(() => (event.key === "Home" ? indexes[0] : indexes[indexes.length - 1]) ?? 0);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!isOpen) open(true);else if (options[focusedIndex]) onSelect(options[focusedIndex]);
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          close();
        }
        break;
    }
  };
  return {
    isOpen,
    open,
    close,
    toggle,
    focusedIndex,
    setFocusedIndex,
    keyboardActive,
    onKeyDown
  };
}

// ---- parts/DropdownOptionRow ----
/** Figma single check: 10 × 8 glyph. */
function CheckGlyph() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 10 8",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 4.2 3.7 6.8 9 1.2",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}

/**
 * One option — Figma Dropdown Option Row (7103:138): Type (Single, Multi) ×
 * State (Default, Hover, Selected, Disabled). 40px row, 16px padding.
 * Single shows a trailing check when selected; Multi shows a leading checkbox.
 * The checkbox is presentational — selection is conveyed by aria-selected.
 */
const DropdownOptionRow = forwardRef(({
  option,
  id,
  multi,
  selected,
  focused,
  onSelect
}, ref) => {
  const disabled = Boolean(option.disabled);
  return /*#__PURE__*/React.createElement("li", {
    ref: ref,
    id: id,
    role: "option",
    "aria-selected": selected,
    "aria-disabled": disabled || undefined,
    className: getDropdownOptionClassName({
      multi,
      selected,
      disabled,
      focused
    })
    // Keep focus on the field so its keyboard model keeps working.
    ,
    onMouseDown: event => event.preventDefault(),
    onClick: () => {
      if (!disabled) onSelect(option);
    }
  }, multi ? /*#__PURE__*/React.createElement("span", {
    className: "acko-dropdown-option-checkbox",
    "aria-hidden": "true"
  }, selected ? /*#__PURE__*/React.createElement(CheckGlyph, null) : null) : null, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: DROPDOWN_OPTION_STYLE,
    as: "span",
    className: "acko-dropdown-option-label"
  }, option.label), !multi && selected ? /*#__PURE__*/React.createElement("span", {
    className: "acko-dropdown-option-check",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(CheckGlyph, null)) : null);
});
DropdownOptionRow.displayName = "DropdownOptionRow";

// ---- parts/DropdownMenu ----
/** Option id used by the field's aria-activedescendant. */
function getDropdownOptionId(menuId, index) {
  return `${menuId}-option-${index}`;
}

/** The listbox: a floating panel on desktop or the body of the bottom sheet on touch. */
const DropdownMenu = forwardRef(({
  id,
  labelId,
  options,
  multi,
  selectedValues,
  focusedIndex,
  onSelect,
  sheet = false,
  style
}, ref) => {
  const rowRefs = useRef([]);

  // Keep the keyboard-highlighted row visible while arrowing through a long list.
  useEffect(() => {
    if (focusedIndex >= 0) rowRefs.current[focusedIndex]?.scrollIntoView({
      block: "nearest"
    });
  }, [focusedIndex]);
  return /*#__PURE__*/React.createElement("ul", {
    ref: ref,
    id: id,
    role: "listbox",
    "aria-labelledby": labelId,
    "aria-multiselectable": multi || undefined,
    className: clsx("acko-dropdown-menu", sheet ? "acko-dropdown-menu-sheet" : "acko-dropdown-menu-floating"),
    style: style
  }, options.map((option, index) => /*#__PURE__*/React.createElement(DropdownOptionRow, {
    key: option.value,
    ref: node => {
      rowRefs.current[index] = node;
    },
    id: getDropdownOptionId(id, index),
    option: option,
    multi: multi,
    selected: selectedValues.includes(option.value),
    focused: index === focusedIndex,
    onSelect: onSelect
  })));
});
DropdownMenu.displayName = "DropdownMenu";

// ---- Dropdown ----

function ChevronIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}

/** Field text: selected label(s), "A, B, +N more" for multi, or the placeholder. */
function getDisplayValue(options, selected, multi, placeholder) {
  const labels = selected.map(v => options.find(o => o.value === v)?.label).filter(Boolean);
  if (labels.length === 0) return placeholder;
  if (!multi) return labels[0];
  return labels.length <= 2 ? labels.join(", ") : `${labels.slice(0, 2).join(", ")}, +${labels.length - 2} more`;
}

/**
 * Select field — Figma Umbrella DS 2.0 → Dropdown (7102:296): 3 sizes ×
 * 8 states, with Dropdown Option Row (7103:138) Single / Multi options.
 *
 * A select-only combobox: the field keeps focus and the highlighted option is
 * announced via aria-activedescendant. On touch devices and narrow screens the
 * options open in a bottom sheet (`@acko/drawer`); otherwise in a floating panel.
 *
 * Controlled: pass `value` and update it in `onChange`. The ref points to the
 * root. Styled by `@acko/css/dropdown.css` (plus drawer.css for the sheet).
 *
 * @example
 * <Dropdown label="Fuel type" options={fuels} value={fuel} onChange={(v) => setFuel(v as string)} />
 *
 * @example
 * <Dropdown variant="multi" label="Add-ons" options={addOns} value={picked} onChange={(v) => setPicked(v as string[])} />
 *
 * @see {@link DropdownProps} for every prop.
 */
const Dropdown = forwardRef(({
  label,
  options,
  value,
  onChange,
  variant = DROPDOWN_DEFAULTS.variant,
  size = DROPDOWN_DEFAULTS.size,
  placeholder = DROPDOWN_DEFAULTS.placeholder,
  helperText,
  errorText,
  error = false,
  success = false,
  disabled = false,
  required = false,
  defaultOpen = false,
  className
}, ref) => {
  const labelId = useId();
  const menuId = useId();
  const helperId = useId();
  const errorId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const prefersSheet = usePrefersSheet();
  const multi = variant === "multi";
  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];
  const hasValue = selectedValues.length > 0;
  const invalid = error || Boolean(errorText);
  const showSuccess = success && !invalid;
  const handleSelect = option => {
    if (option.disabled) return;
    if (multi) {
      onChange(selectedValues.includes(option.value) ? selectedValues.filter(v => v !== option.value) : [...selectedValues, option.value]);
      return;
    }
    onChange(option.value);
    nav.close();
  };
  const nav = useDropdownNavigation({
    options,
    multi,
    selectedValue: multi ? undefined : selectedValues[0],
    disabled,
    defaultOpen,
    onSelect: handleSelect
  });
  const useSheet = nav.isOpen && prefersSheet;
  const useFloating = nav.isOpen && !prefersSheet;
  const closeMenu = nav.close;
  const floatingStyle = useFloatingMenu({
    active: useFloating,
    triggerRef,
    menuRef,
    optionCount: options.length,
    onScrollAway: closeMenu
  });
  useEffect(() => setMounted(true), []);

  // Close the floating menu on a pointer press outside the field and the menu.
  useEffect(() => {
    if (!useFloating) return undefined;
    const handlePointerDown = event => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      closeMenu();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [useFloating, closeMenu]);
  const setRootRef = node => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);else if (ref) ref.current = node;
  };
  const message = invalid && errorText ? "error" : helperText ? "helper" : null;
  const activeDescendant = useFloating && nav.keyboardActive && options[nav.focusedIndex] ? getDropdownOptionId(menuId, nav.focusedIndex) : undefined;
  const menuProps = {
    id: menuId,
    labelId,
    options,
    multi,
    selectedValues,
    onSelect: handleSelect
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    ref: setRootRef,
    className: getDropdownClassName({
      size,
      open: nav.isOpen,
      disabled,
      className
    }),
    onKeyDown: nav.onKeyDown
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: labelId,
    textStyle: DROPDOWN_LABEL_STYLE[size],
    as: "span",
    className: getDropdownLabelClassName({
      open: nav.isOpen,
      invalid,
      disabled
    })
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "acko-dropdown-required",
    "aria-hidden": "true"
  }, "*") : null), /*#__PURE__*/React.createElement("button", {
    ref: triggerRef,
    type: "button",
    role: "combobox",
    className: getDropdownTriggerClassName({
      size,
      open: nav.isOpen,
      invalid,
      success: showSuccess,
      filled: hasValue
    }),
    "aria-expanded": nav.isOpen,
    "aria-haspopup": "listbox",
    "aria-controls": menuId,
    "aria-labelledby": labelId,
    "aria-activedescendant": activeDescendant,
    "aria-describedby": message === "error" ? errorId : message === "helper" ? helperId : undefined,
    "aria-invalid": invalid || undefined,
    "aria-required": required || undefined,
    disabled: disabled,
    onClick: nav.toggle
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: DROPDOWN_VALUE_STYLE[size],
    as: "span",
    className: hasValue ? "acko-dropdown-value" : "acko-dropdown-value acko-dropdown-placeholder"
  }, getDisplayValue(options, selectedValues, multi, placeholder)), /*#__PURE__*/React.createElement("span", {
    className: "acko-dropdown-chevron",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(ChevronIcon, null))), message === "error" ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: errorId,
    textStyle: DROPDOWN_MESSAGE_STYLE[size],
    as: "span",
    className: "acko-dropdown-error-text",
    role: "alert"
  }, errorText) : message === "helper" ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: helperId,
    textStyle: DROPDOWN_MESSAGE_STYLE[size],
    as: "span",
    className: getDropdownHelperClassName({
      invalid,
      success: showSuccess,
      disabled
    })
  }, helperText) : null, /*#__PURE__*/React.createElement(__ds_scope.Drawer, {
    open: useSheet,
    side: "bottom",
    size: "lg",
    title: label,
    onClose: nav.close,
    bodyClassName: "acko-dropdown-sheet-body"
  }, /*#__PURE__*/React.createElement(DropdownMenu, _extends({}, menuProps, {
    focusedIndex: -1,
    sheet: true
  })))), mounted && useFloating ? createPortal(/*#__PURE__*/React.createElement("div", {
    className: "acko-dropdown-portal-layer"
  }, /*#__PURE__*/React.createElement(DropdownMenu, _extends({}, menuProps, {
    ref: menuRef,
    focusedIndex: nav.keyboardActive ? nav.focusedIndex : -1,
    style: floatingStyle
  }))), document.body) : null);
});
Dropdown.displayName = "Dropdown";
Object.assign(__ds_scope, { Dropdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pickers/Dropdown.jsx", error: String((e && e.message) || e) }); }

// components/selection/Checkbox.jsx
try { (() => {
/* ACKO Design System — Checkbox
   Ported from @acko/checkbox (acko-design-system-react, v2_migration). Styling: css/components/checkbox.css via styles.css */
const {
  useEffect,
  useRef,
  forwardRef,
  useId
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Checkbox.types ----

// ---- Checkbox.constants ----
/** Figma Checkbox `Size` values (box 16 / 20 / 24px). */
const CHECKBOX_SIZES = ["sm", "md", "lg"];

/** Values used when the matching prop is not passed. */
const CHECKBOX_DEFAULTS = {
  size: "md"
};

/**
 * Label / card title text style per size (Figma 7094:218):
 * SM 14/20, MD 16/24, LG 18/26 — LG's 26px line height is set in checkbox.css.
 */
const CHECKBOX_LABEL_STYLE = {
  sm: "body-md-medium",
  md: "body-lg-medium",
  lg: "label-xl-medium"
};

// ---- Checkbox.classes ----
/** Root label classes for size and state; the size class sets the per-size custom properties. Internal. */
function getCheckboxClassName({
  size,
  checked,
  indeterminate,
  disabled,
  error,
  hasDescription,
  className
}) {
  return clsx("acko-checkbox", `acko-checkbox-${size}`, checked && "acko-checkbox-checked", indeterminate && "acko-checkbox-indeterminate", disabled && "acko-checkbox-disabled", error && "acko-checkbox-error", hasDescription && "acko-checkbox-has-description", className);
}

// ---- hooks/useIndeterminateInput ----
/**
 * Ref for the native checkbox that keeps its DOM-only `indeterminate`
 * property in sync (React has no attribute for it).
 */
function useIndeterminateInput(indeterminate) {
  const inputRef = useRef(null);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);
  return inputRef;
}

// ---- Checkbox ----
/** Figma check glyph; `pathLength` lets the draw animation run 0 → 1. */
function CheckIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m3.5 8.1 2.7 2.7 6.3-6.6",
    pathLength: 1,
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}

/**
 * Checkbox — Figma Umbrella DS 2.0 → Checkbox (7094:218): Default and Card
 * types, 3 sizes, 8 states. A native checkbox (keyboard, forms, screen
 * readers) with a drawn box, optional label and description.
 *
 * Controlled: pass `checked` and update it in `onChange`. The ref points to
 * the root `<label>`. Styled by `@acko/css/checkbox.css`, which the app must
 * import once.
 *
 * @example
 * <Checkbox label="I agree to the terms" checked={agreed} onChange={setAgreed} />
 *
 * @example
 * // Figma Card type: title + description
 * <Checkbox size="lg" label="Zero depreciation" description="Full claim, no deductions" checked={zeroDep} onChange={setZeroDep} />
 *
 * @see {@link CheckboxProps} for every prop.
 */
const Checkbox = forwardRef(({
  label,
  description,
  checked,
  indeterminate = false,
  onChange,
  size = CHECKBOX_DEFAULTS.size,
  disabled = false,
  error = false,
  className
}, ref) => {
  const inputRef = useIndeterminateInput(indeterminate);
  const descriptionId = useId();
  const hasText = Boolean(label || description);
  return /*#__PURE__*/React.createElement("label", {
    ref: ref,
    className: getCheckboxClassName({
      size,
      checked,
      indeterminate,
      disabled,
      error,
      hasDescription: Boolean(description),
      className
    })
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    className: "acko-checkbox-native",
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    "aria-checked": indeterminate ? "mixed" : checked,
    "aria-invalid": error || undefined,
    "aria-describedby": description ? descriptionId : undefined,
    onChange: event => onChange(event.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "acko-checkbox-box",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-checkbox-icon"
  }, indeterminate ? /*#__PURE__*/React.createElement("span", {
    className: "acko-checkbox-dash"
  }) : checked ? /*#__PURE__*/React.createElement(CheckIcon, null) : null)), hasText ? /*#__PURE__*/React.createElement("span", {
    className: "acko-checkbox-text"
  }, label ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: CHECKBOX_LABEL_STYLE[size],
    as: "span",
    className: "acko-checkbox-label"
  }, label) : null, description ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    id: descriptionId,
    textStyle: "body-md-regular",
    color: "secondary",
    as: "span",
    className: "acko-checkbox-description"
  }, description) : null) : null);
});
Checkbox.displayName = "Checkbox";
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/selection/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Chip
   Ported from @acko/chip (acko-design-system-react, v2_migration). Styling: css/components/chip.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Chip.types ----

// ---- Chip.constants ----
/** Figma Chip Selector `Size` (Umbrella DS 2.0, node 12276:2): 40 / 48 / 56px tall. */
const CHIP_SIZES = ["sm", "md", "lg"];

/** Values used when `size` is not passed. */
const CHIP_DEFAULTS = {
  size: "sm"
};

/**
 * Label text style per size. Figma: Regular in Default / Hover / Pressed / Disabled
 * (SM Body/MD, MD Body/LG, LG 18/26 — line height set in CSS); Medium when Selected
 * (Label/MD, Label/LG, Label/XL).
 */
const CHIP_TEXT_STYLES = {
  sm: {
    regular: "body-md-regular",
    selected: "label-md-medium"
  },
  md: {
    regular: "body-lg-regular",
    selected: "label-lg-medium"
  },
  lg: {
    regular: "label-xl-regular",
    selected: "label-xl-medium"
  }
};

// ---- Chip.classes ----
/** Size sets the --acko-chip-* custom properties; `selected` switches the colours. */
function getChipClassName(size, selected, className) {
  return clsx("acko-chip", `acko-chip-${size}`, selected && "acko-chip-selected", className);
}

// ---- Chip ----
/**
 * Pill button for picking an option from a small set (e.g. 1 / 2 / 3 years).
 *
 * Figma: Umbrella DS 2.0 → Chip Selector (12276:2) — `State` Default, Hover,
 * Pressed, Selected, Disabled × `Size` SM / MD / LG, with an optional leading icon.
 * Hover and Pressed follow the pointer; Selected and Disabled are props.
 *
 * @example
 * <Chip label="1 year" selected={years === 1} onSelect={() => setYears(1)} />
 * <Chip label="Home" icon={<HomeIcon />} size="md" />
 */
const Chip = forwardRef(function Chip({
  label,
  size = CHIP_DEFAULTS.size,
  icon,
  selected = false,
  disabled = false,
  onSelect,
  onClick,
  className,
  ...rest
}, ref) {
  const textStyle = CHIP_TEXT_STYLES[size][selected ? "selected" : "regular"];
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    type: "button",
    className: getChipClassName(size, selected, className),
    "aria-pressed": selected,
    disabled: disabled,
    onClick: event => {
      onClick?.(event);
      if (!event.defaultPrevented) onSelect?.();
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    className: "acko-chip-icon",
    "aria-hidden": "true"
  }, icon) : null, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: textStyle,
    className: "acko-chip-label"
  }, label));
});
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/Chip.jsx", error: String((e && e.message) || e) }); }

// components/selection/RadioGroup.jsx
try { (() => {
/* ACKO Design System — RadioGroup
   Ported from @acko/radio (acko-design-system-react, v2_migration). Styling: css/components/radio.css via styles.css */
const {
  forwardRef,
  useId
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- RadioGroup.types ----

// ---- RadioGroup.constants ----
/** Figma Radio `Size` values (circle 16 / 20 / 24px). */
const RADIO_SIZES = ["sm", "md", "lg"];

/** Figma Radio `Type`: `default` (circle + label) or `card` (circle + title + description). */
const RADIO_VARIANTS = ["default", "card"];

/** Layout of the options. */
const RADIO_ORIENTATIONS = ["vertical", "horizontal"];

/** Values used when the matching prop is not passed. */
const RADIO_DEFAULTS = {
  size: "md",
  variant: "default",
  orientation: "vertical"
};

/**
 * Option label / card title text style per size (Figma 7095:206):
 * SM 14/20, MD 16/24, LG 18/26 — LG's 26px line height is set in radio.css.
 */
const RADIO_LABEL_STYLE = {
  sm: "label-md-medium",
  md: "body-lg-medium",
  lg: "label-xl-medium"
};

// ---- RadioGroup.classes ----
/** Root radiogroup classes; the size class sets the per-size custom properties. Internal. */
function getRadioGroupClassName({
  size,
  disabled,
  error,
  className
}) {
  return clsx("acko-radio-group", `acko-radio-${size}`, disabled && "acko-radio-group-disabled", error && "acko-radio-group-error", className);
}

/** Options container layout. Internal. */
function getRadioOptionsClassName(orientation) {
  return clsx("acko-radio-options", orientation === "horizontal" ? "acko-radio-horizontal" : "acko-radio-vertical");
}

/**
 * Option row classes. Every option gets `acko-radio-item`; card options add
 * `acko-radio-card-item`, so state rules apply to both types. Internal.
 */
function getRadioItemClassName({
  variant,
  hasDescription,
  checked,
  disabled,
  error
}) {
  return clsx("acko-radio-item", variant === "card" && "acko-radio-card-item", hasDescription && "acko-radio-item-has-description", checked && "acko-radio-item-selected", disabled && "acko-radio-item-disabled", error && "acko-radio-error");
}

// ---- parts/RadioGroupOption ----
/**
 * One option: visually hidden native radio (keyboard, form and screen-reader
 * behaviour) + drawn circle + label and optional description.
 */
function RadioGroupOption({
  option,
  id,
  name,
  size,
  variant,
  checked,
  disabled,
  error,
  onSelect
}) {
  const descriptionId = option.description ? `${id}-description` : undefined;
  return /*#__PURE__*/React.createElement("label", {
    className: getRadioItemClassName({
      variant,
      hasDescription: Boolean(option.description),
      checked,
      disabled,
      error
    })
  }, /*#__PURE__*/React.createElement("input", {
    className: "acko-radio-native",
    type: "radio",
    name: name,
    value: option.value,
    checked: checked,
    disabled: disabled,
    "aria-describedby": descriptionId,
    "aria-invalid": error || undefined,
    onChange: () => {
      if (!disabled) onSelect(option.value);
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "acko-radio-circle",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "acko-radio-dot"
  })), /*#__PURE__*/React.createElement("span", {
    className: "acko-radio-text"
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    textStyle: RADIO_LABEL_STYLE[size],
    className: "acko-radio-label-text"
  }, option.label), option.description ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "span",
    id: descriptionId,
    textStyle: "body-md-regular",
    color: "secondary",
    className: "acko-radio-description"
  }, option.description) : null));
}

// ---- RadioGroup ----
/**
 * Single choice from a list — Figma Umbrella DS 2.0 → Radio (7095:206):
 * Default and Card types, 3 sizes, 7 states. Built on native radio inputs, so
 * Tab enters the group and arrow keys move the selection.
 *
 * Controlled: pass `value` and update it in `onChange`. The ref points to the
 * root `radiogroup` element. Styled by `@acko/css/radio.css`, which the app
 * must import once.
 *
 * @example
 * <RadioGroup
 *   label="Claim type"
 *   value={type}
 *   onChange={setType}
 *   options={[{ value: "cashless", label: "Cashless" }, { value: "reimburse", label: "Reimbursement" }]}
 * />
 *
 * @example
 * // Card type: title + description per option
 * <RadioGroup variant="card" size="lg" label="Plan" value={plan} onChange={setPlan} options={plans} />
 *
 * @see {@link RadioGroupProps} for every prop.
 */
const RadioGroup = forwardRef(({
  label,
  options,
  value,
  onChange,
  size = RADIO_DEFAULTS.size,
  variant = RADIO_DEFAULTS.variant,
  disabled = false,
  error = false,
  orientation = RADIO_DEFAULTS.orientation,
  className
}, ref) => {
  const generatedId = useId();
  const labelId = `${generatedId}-label`;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    role: "radiogroup",
    "aria-labelledby": labelId,
    "aria-invalid": error || undefined,
    className: getRadioGroupClassName({
      size,
      disabled,
      error,
      className
    })
  }, /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    as: "div",
    id: labelId,
    textStyle: "label-xl-medium",
    className: "acko-radio-group-label"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: getRadioOptionsClassName(orientation)
  }, options.map((option, index) => /*#__PURE__*/React.createElement(RadioGroupOption, {
    key: option.value,
    option: option,
    id: `${generatedId}-option-${index}`,
    name: generatedId,
    size: size,
    variant: variant,
    checked: option.value === value,
    disabled: disabled || Boolean(option.disabled),
    error: error,
    onSelect: onChange
  }))));
});
RadioGroup.displayName = "RadioGroup";
Object.assign(__ds_scope, { RadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/RadioGroup.jsx", error: String((e && e.message) || e) }); }

// components/selection/Slider.jsx
try { (() => {
/* ACKO Design System — Slider
   Ported from @acko/slider (acko-design-system-react, v2_migration). Styling: css/components/slider.css via styles.css */
const {
  forwardRef,
  useCallback,
  useMemo,
  useRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Slider ----
const Slider = forwardRef(({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showValue = false,
  showTicks = false,
  size = "md",
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy
}, ref) => {
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const lower = Math.min(min, max);
  const upper = Math.max(min, max);
  const range = Math.max(upper - lower, Number.EPSILON);
  const normalizedValue = snapValue(value, lower, upper, step);
  const ratio = (normalizedValue - lower) / range;
  const ticks = useMemo(() => showTicks ? buildTicks(lower, upper, step) : [], [lower, showTicks, step, upper]);
  const updateFromClientX = useCallback(clientX => {
    if (disabled || !trackRef.current) {
      return;
    }
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
    const nextValue = lower + clamp(ratio, 0, 1) * range;
    onChange(snapValue(nextValue, lower, upper, step));
  }, [disabled, lower, onChange, range, step, upper]);
  const handlePointerDown = event => {
    if (disabled) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    thumbRef.current?.focus();
    updateFromClientX(event.clientX);
  };
  const handlePointerMove = event => {
    if (disabled || !event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    updateFromClientX(event.clientX);
  };
  const handlePointerUp = event => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const handleKeyDown = event => {
    if (disabled) {
      return;
    }
    const pageStep = range * 0.1;
    const stepSize = sanitizeStep(step);
    let nextValue;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextValue = normalizedValue - stepSize;
        break;
      case "ArrowRight":
      case "ArrowUp":
        nextValue = normalizedValue + stepSize;
        break;
      case "PageDown":
        nextValue = normalizedValue - pageStep;
        break;
      case "PageUp":
        nextValue = normalizedValue + pageStep;
        break;
      case "Home":
        nextValue = lower;
        break;
      case "End":
        nextValue = upper;
        break;
      default:
        return;
    }
    event.preventDefault();
    onChange(snapValue(nextValue, lower, upper, step));
  };
  const sliderStyle = {
    "--acko-slider-ratio": String(ratio)
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: clsx("acko-slider", `acko-slider-${size}`, disabled && "acko-slider-disabled", className),
    style: sliderStyle
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    className: "acko-slider-track",
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: handlePointerUp
  }, /*#__PURE__*/React.createElement("div", {
    className: "acko-slider-fill"
  }), /*#__PURE__*/React.createElement("div", {
    ref: thumbRef,
    className: "acko-slider-thumb",
    role: "slider",
    tabIndex: disabled ? -1 : 0,
    "aria-valuemin": min,
    "aria-valuemax": max,
    "aria-valuenow": normalizedValue,
    "aria-disabled": disabled || undefined,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    onKeyDown: handleKeyDown
  })), showTicks ? /*#__PURE__*/React.createElement("div", {
    className: "acko-slider-ticks",
    "aria-hidden": "true"
  }, ticks.map(tick => /*#__PURE__*/React.createElement("span", {
    key: tick,
    className: clsx("acko-slider-tick", tick <= normalizedValue && "acko-slider-tick-filled")
  }))) : null, showValue ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
    textStyle: "label-sm-medium",
    as: "div",
    className: "acko-slider-value"
  }, formatValue(normalizedValue)) : null);
});
Slider.displayName = "Slider";
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
function sanitizeStep(step) {
  return Number.isFinite(step) && step > 0 ? step : 1;
}
function snapValue(value, min, max, step) {
  const stepSize = sanitizeStep(step);
  const clamped = clamp(value, min, max);
  const snapped = min + Math.round((clamped - min) / stepSize) * stepSize;
  return Number(clamp(snapped, min, max).toFixed(getPrecision(stepSize)));
}
function getPrecision(step) {
  const decimalPart = step.toString().split(".")[1];
  return decimalPart?.length ?? 0;
}
function buildTicks(min, max, step) {
  const stepSize = sanitizeStep(step);
  const ticks = [];
  const precision = getPrecision(stepSize);
  for (let value = min; value <= max; value += stepSize) {
    ticks.push(Number(value.toFixed(precision)));
  }
  if (ticks[ticks.length - 1] !== max) {
    ticks.push(max);
  }
  return ticks;
}
function formatValue(value) {
  return Number.isInteger(value) ? String(value) : String(value);
}
Object.assign(__ds_scope, { Slider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/Slider.jsx", error: String((e && e.message) || e) }); }

// components/selection/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ACKO Design System — Switch
   Ported from @acko/switch (acko-design-system-react, v2_migration). Styling: css/components/switch.css via styles.css */
const {
  forwardRef
} = React;
function clsx(...args) {
  const out = [];
  const add = v => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(v);else if (Array.isArray(v)) v.forEach(add);else if (typeof v === "object") for (const k in v) if (v[k]) out.push(k);
  };
  args.forEach(add);
  return out.join(" ");
}

// ---- Switch.types ----

// ---- Switch.constants ----
/** Figma Toggle `Size` values (track 36×20 / 44×24 / 52×28). */
const SWITCH_SIZES = ["sm", "md", "lg"];

/** Values used when the matching prop is not passed. */
const SWITCH_DEFAULTS = {
  size: "md"
};

/**
 * Label style per size (Figma Body/MD/Medium, Body/LG/Medium, 18/26 Medium).
 * LG's 26px line height is set in switch.css.
 */
const SWITCH_LABEL_STYLE = {
  sm: "body-md-medium",
  md: "body-lg-medium",
  lg: "label-xl-medium"
};

// ---- Switch.classes ----
/** Root classes; the size class sets the per-size custom properties. Internal. */
function getSwitchClassName({
  size,
  checked,
  disabled,
  className
}) {
  return clsx("acko-switch", `acko-switch-${size}`, checked && "acko-switch-checked", disabled && "acko-switch-disabled", className);
}

// ---- Switch ----
/**
 * On / off control — Figma Umbrella DS 2.0 → Toggle (7099:176):
 * 3 sizes × 5 states (Off, On, Focused, Disabled Off, Disabled On).
 * A native checkbox with `role="switch"`, so Space toggles and forms submit it.
 *
 * The ref points to the root `<label>`. Styled by `@acko/css/switch.css`,
 * which the app must import once.
 *
 * @example
 * <Switch label="Auto-renew policy" checked={autoRenew} onCheckedChange={setAutoRenew} />
 *
 * @example
 * // No visible label: name it for screen readers
 * <Switch aria-label="Notifications" checked={on} onCheckedChange={setOn} size="sm" />
 *
 * @see {@link SwitchProps} for every prop.
 */
const Switch = forwardRef(({
  checked,
  onCheckedChange,
  disabled = false,
  size = SWITCH_DEFAULTS.size,
  label,
  className,
  ...inputProps
}, ref) => /*#__PURE__*/React.createElement("label", {
  ref: ref,
  className: getSwitchClassName({
    size,
    checked,
    disabled,
    className
  })
}, /*#__PURE__*/React.createElement("input", _extends({}, inputProps, {
  className: "acko-switch-native",
  type: "checkbox",
  role: "switch",
  checked: checked,
  disabled: disabled,
  onChange: event => onCheckedChange(event.target.checked)
})), /*#__PURE__*/React.createElement("span", {
  className: "acko-switch-track",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("span", {
  className: "acko-switch-thumb"
})), label ? /*#__PURE__*/React.createElement(__ds_scope.Typography, {
  textStyle: SWITCH_LABEL_STYLE[size],
  as: "span",
  className: "acko-switch-label"
}, label) : null));
Switch.displayName = "Switch";
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/selection/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/car-insurance-web/LandingPage.jsx
try { (() => {
/* ACKO car insurance landing page — composes Sections.jsx */
const {
  Typography: T,
  Surface: Sf,
  Card: Cd,
  Button: Btn,
  IconTile: Tile,
  Accordion: Acc,
  AccordionItem: AccItem,
  Alert: Al,
  useToast
} = window.ACKODesignSystem_cdd7cc;
const Ic = window.AckoIcon;
function LandingPage({
  layout
}) {
  const desktop = layout === "desktop";
  const {
    toast
  } = useToast();
  const [plan, setPlan] = React.useState(null);
  const plansRef = React.useRef(null);
  const scrollToPlans = () => {
    const el = plansRef.current;
    if (!el) return;
    const sc = document.scrollingElement;
    sc.scrollTo({
      top: el.getBoundingClientRect().top + sc.scrollTop - 16,
      behavior: "smooth"
    });
    toast.success("Prices ready for MH 12 AB 1234", {
      description: "3 plans match your car."
    });
  };
  const pick = p => {
    setPlan(p.id);
    toast.info(`${p.name} selected`, {
      description: `${p.price} ${p.period}`
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surfacePagePrimary)",
      paddingTop: 1
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      maxWidth: desktop ? 1120 : 390,
      margin: "0 auto",
      padding: desktop ? "20px 32px" : "20px 16px 0",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.svg",
    alt: "ACKO",
    style: {
      height: 22
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    size: "sm"
  }, "Sign in"), desktop ? /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    size: "sm"
  }, "Renew policy") : null)), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop,
    top: desktop ? 32 : 20
  }, desktop ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 400px",
      gap: 32,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement(Sf, {
    variant: "brand",
    padding: "lg",
    style: {
      borderRadius: "var(--radius4xl)"
    }
  }, /*#__PURE__*/React.createElement(HeroCopy, null)), /*#__PURE__*/React.createElement(QuoteForm, {
    onCheck: scrollToPlans
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Sf, {
    variant: "brand",
    padding: "md"
  }, /*#__PURE__*/React.createElement(HeroCopy, {
    compact: true
  })), /*#__PURE__*/React.createElement(QuoteForm, {
    compact: true,
    onCheck: scrollToPlans
  }))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop,
    top: 24
  }, /*#__PURE__*/React.createElement(Cd, {
    variant: "secondary"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      padding: desktop ? "20px 32px" : "16px 12px",
      gap: 8
    }
  }, CAR_STATS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      textAlign: "center",
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(T, {
    textStyle: "heading-lg",
    align: "center"
  }, s.value), /*#__PURE__*/React.createElement(T, {
    textStyle: "helper-xs-regular",
    color: "secondary",
    align: "center"
  }, s.label)))))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop
  }, /*#__PURE__*/React.createElement(T, {
    textStyle: desktop ? "heading-xl" : "heading-lg",
    style: {
      marginBottom: 16
    }
  }, "Why ACKO for your car?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: desktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Tile, {
    icon: /*#__PURE__*/React.createElement(Ic, {
      name: "Zap",
      size: 28
    }),
    label: "Instant quote",
    subtitle: "Under 2 min",
    variant: "tile",
    size: "md",
    onTap: () => {}
  }), /*#__PURE__*/React.createElement(Tile, {
    icon: /*#__PURE__*/React.createElement(Ic, {
      name: "Shield",
      size: 28
    }),
    label: "Zero paperwork",
    subtitle: "100% digital",
    variant: "tile",
    size: "md",
    onTap: () => {}
  }), /*#__PURE__*/React.createElement(Tile, {
    icon: /*#__PURE__*/React.createElement(Ic, {
      name: "Wrench",
      size: 28
    }),
    label: "Cashless repair",
    subtitle: "4,500+ garages",
    variant: "tile",
    size: "md",
    onTap: () => {}
  }), /*#__PURE__*/React.createElement(Tile, {
    icon: /*#__PURE__*/React.createElement(Ic, {
      name: "Headphones",
      size: 28
    }),
    label: "24\xD77 support",
    subtitle: "Real humans",
    variant: "tile",
    size: "md",
    onTap: () => {}
  }))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop,
    top: 24
  }, /*#__PURE__*/React.createElement(Al, {
    variant: "info",
    layout: "inline",
    title: "IRDAI licensed insurer"
  }, "ACKO General Insurance is regulated by IRDAI. Your policy document is delivered instantly to the app and your inbox.")), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop
  }, /*#__PURE__*/React.createElement("div", {
    ref: plansRef,
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(T, {
    textStyle: desktop ? "heading-xl" : "heading-lg"
  }, "Pick your cover"), /*#__PURE__*/React.createElement(T, {
    textStyle: "body-md-regular",
    color: "secondary",
    style: {
      marginTop: 4
    }
  }, "All plans include digital policy & hassle-free claims")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: desktop ? "row" : "column",
      gap: 12
    }
  }, CAR_PLANS.map(p => /*#__PURE__*/React.createElement(PlanCard, {
    key: p.id,
    plan: p,
    selected: plan === p.id,
    onSelect: pick
  })))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop
  }, /*#__PURE__*/React.createElement(Sf, {
    variant: "brandLight",
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--textBrandDefault)",
      display: "flex",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    name: "Sparkles",
    size: 24
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(T, {
    textStyle: "body-md-semibold",
    color: "brand"
  }, "\u20B9500 off for first-time buyers"), /*#__PURE__*/React.createElement(T, {
    textStyle: "body-sm-regular",
    color: "secondary"
  }, "Use code ", /*#__PURE__*/React.createElement(T, {
    as: "span",
    textStyle: "body-sm-medium"
  }, "DRIVE500"), " at checkout. Valid till 30 Jun 2026."))))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop
  }, /*#__PURE__*/React.createElement(T, {
    textStyle: desktop ? "heading-xl" : "heading-lg",
    style: {
      marginBottom: 16
    }
  }, "Frequently asked questions"), /*#__PURE__*/React.createElement(Cd, {
    variant: "secondary"
  }, /*#__PURE__*/React.createElement(Acc, {
    type: "single",
    defaultValue: "zero-dep"
  }, CAR_FAQ.map(f => /*#__PURE__*/React.createElement(AccItem, {
    key: f.value,
    value: f.value,
    title: f.trigger
  }, f.content))))), /*#__PURE__*/React.createElement(LandingSection, {
    desktop: desktop,
    bottom: 32
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Sf, {
    variant: "inverted",
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: desktop ? "row" : "column",
      alignItems: desktop ? "center" : "stretch",
      justifyContent: "space-between",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(T, {
    textStyle: "heading-lg",
    color: "static"
  }, "Ready to insure your car?"), /*#__PURE__*/React.createElement(T, {
    textStyle: "body-md-regular",
    color: "static",
    style: {
      opacity: 0.85,
      marginTop: 4
    }
  }, "Join 1 crore+ customers who trust ACKO")), /*#__PURE__*/React.createElement(Btn, {
    variant: "primary-on-dark",
    size: "lg",
    fullWidth: !desktop,
    onClick: scrollToPlans
  }, "Get started"))))));
}
window.LandingPage = LandingPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/car-insurance-web/LandingPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/car-insurance-web/Sections.jsx
try { (() => {
/* ACKO car insurance landing — sections. Recreated from storybook/stories/examples/CarInsuranceLanding.stories.tsx */
const {
  Typography,
  Surface,
  Card,
  TextInput,
  Dropdown,
  DateInput,
  Button,
  Badge,
  IconTile,
  Accordion,
  AccordionItem,
  Alert
} = window.ACKODesignSystem_cdd7cc;
const LI = window.AckoIcon;
const CAR_FAQ = [{
  value: "zero-dep",
  trigger: "What is zero depreciation cover?",
  content: "Zero dep ensures you receive the full claim amount without deducting depreciation on parts like plastic, rubber, and fibre. Ideal for cars under 5 years old."
}, {
  value: "claim-time",
  trigger: "How long do car claims take?",
  content: "ACKO settles most repair claims within 48 hours at partner garages. Cashless repairs are approved at the workshop — no upfront payment needed."
}, {
  value: "ncb",
  trigger: "Will I lose my No Claim Bonus?",
  content: "NCB is protected on comprehensive plans when you don't make a claim. You can also buy NCB protection as an add-on to safeguard your discount after one claim."
}, {
  value: "inspect",
  trigger: "Is physical inspection required?",
  content: "For renewals and most new policies, self-inspection via the ACKO app is enough. We'll guide you through a quick photo upload in under 5 minutes."
}];
const CAR_PLANS = [{
  id: "third-party",
  name: "Third party",
  price: "₹2,149",
  period: "/ year",
  tag: null,
  features: ["Mandatory liability cover", "Personal accident ₹15L", "Legal compliance"]
}, {
  id: "comprehensive",
  name: "Comprehensive",
  price: "₹8,499",
  period: "/ year",
  tag: "Most popular",
  features: ["Own damage + third party", "Cashless at 4,500+ garages", "24×7 roadside assist"]
}, {
  id: "zero-dep",
  name: "Comprehensive + Zero dep",
  price: "₹10,299",
  period: "/ year",
  tag: "Best value",
  features: ["Everything in Comprehensive", "Zero depreciation on parts", "Engine protect add-on"]
}];
const CAR_STATS = [{
  value: "4.8★",
  label: "App rating"
}, {
  value: "48 hr",
  label: "Avg. claim time"
}, {
  value: "4,500+",
  label: "Garage network"
}];
const FUEL_OPTIONS = [{
  value: "petrol",
  label: "Petrol"
}, {
  value: "diesel",
  label: "Diesel"
}, {
  value: "cng",
  label: "CNG"
}, {
  value: "electric",
  label: "Electric"
}];
function LandingSection({
  desktop,
  top = 32,
  children,
  bottom
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: desktop ? 1120 : 390,
      margin: `${top}px auto ${bottom || 0}px`,
      padding: desktop ? "0 32px" : "0 16px",
      boxSizing: "border-box"
    }
  }, children);
}
function HeroCopy({
  compact
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: compact ? 8 : 12,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    color: "green",
    size: "sm"
  }, "Car insurance"), /*#__PURE__*/React.createElement(Typography, {
    textStyle: compact ? "heading-xl" : "heading-2xl",
    color: "static"
  }, "Drive worry-free with ACKO"), /*#__PURE__*/React.createElement(Typography, {
    textStyle: "body-lg-regular",
    color: "static",
    style: {
      opacity: 0.92,
      maxWidth: 480
    }
  }, "Comprehensive cover, cashless repairs, and claims settled in 48 hours \u2014 all from your phone."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 4
    }
  }, ["No agents", "Instant policy", "App-first claims"].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      padding: "4px 10px",
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)",
      border: "1px solid rgba(255,255,255,0.25)"
    }
  }, /*#__PURE__*/React.createElement(Typography, {
    as: "span",
    textStyle: "label-xs-medium",
    color: "static"
  }, c)))));
}
function QuoteForm({
  compact,
  onCheck
}) {
  const [reg, setReg] = React.useState("MH 12 AB 1234");
  const [fuel, setFuel] = React.useState("petrol");
  const [start, setStart] = React.useState(new Date(2026, 10, 1));
  return /*#__PURE__*/React.createElement(Card, {
    variant: "primary"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: compact ? 16 : 24,
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Typography, {
    textStyle: compact ? "heading-lg" : "heading-xl"
  }, "Get your car insured"), /*#__PURE__*/React.createElement(Typography, {
    textStyle: "body-md-regular",
    color: "secondary",
    style: {
      marginTop: 4
    }
  }, "Enter details for an instant quote \u2014 no spam calls.")), /*#__PURE__*/React.createElement(TextInput, {
    label: "Car registration number",
    value: reg,
    onChange: e => setReg(e.target.value),
    placeholder: "e.g. MH 12 AB 1234",
    leftIcon: /*#__PURE__*/React.createElement(LI, {
      name: "Car",
      size: 18
    }),
    size: "lg"
  }), /*#__PURE__*/React.createElement(Dropdown, {
    label: "Fuel type",
    placeholder: "Select fuel type",
    options: FUEL_OPTIONS,
    value: fuel,
    onChange: setFuel,
    size: "lg"
  }), /*#__PURE__*/React.createElement(DateInput, {
    label: "Policy start date",
    value: start,
    onChange: setStart
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: onCheck
  }, "Check prices"), /*#__PURE__*/React.createElement(Typography, {
    textStyle: "helper-xs-regular",
    color: "secondary",
    align: "center"
  }, "By continuing you agree to our terms & privacy policy")));
}
function PlanCard({
  plan,
  selected,
  onSelect
}) {
  const hl = plan.id === "comprehensive";
  return /*#__PURE__*/React.createElement(Card, {
    variant: hl ? "primary" : "secondary",
    style: {
      flex: "1 1 0",
      minWidth: 0,
      outline: selected ? "2px solid var(--brandSelectionDefault)" : "none",
      outlineOffset: -2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      height: "100%",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Typography, {
    textStyle: "heading-md"
  }, plan.name), plan.tag ? /*#__PURE__*/React.createElement(Badge, {
    color: "purple",
    size: "sm"
  }, plan.tag) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Typography, {
    textStyle: "heading-xl",
    color: "brand"
  }, plan.price), /*#__PURE__*/React.createElement(Typography, {
    textStyle: "body-sm-regular",
    color: "secondary"
  }, plan.period)), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: "none",
      display: "grid",
      gap: 8,
      flex: 1
    }
  }, plan.features.map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    style: {
      display: "flex",
      gap: 8,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--textBrandDefault)",
      marginTop: 2,
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(LI, {
    name: "CircleCheck",
    size: 16
  })), /*#__PURE__*/React.createElement(Typography, {
    textStyle: "body-md-regular",
    color: "secondary"
  }, f)))), /*#__PURE__*/React.createElement(Button, {
    variant: hl ? "primary" : "secondary",
    size: "md",
    fullWidth: true,
    onClick: () => onSelect(plan)
  }, selected ? "Selected" : "Select plan")));
}
Object.assign(window, {
  CAR_FAQ,
  CAR_PLANS,
  CAR_STATS,
  LandingSection,
  HeroCopy,
  QuoteForm,
  PlanCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/car-insurance-web/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/HomeScreen.jsx
try { (() => {
/* ACKO mobile app — Home screen. Recreated from storybook/stories/examples/BranchShowcase.stories.tsx (product sections only). */
const {
  Typography: MT,
  Surface: MSurface,
  Card: MCard,
  DateInput: MDate,
  Button: MBtn,
  Badge: MBadge,
  IconTile: MTile,
  Accordion: MAcc,
  AccordionItem: MAccItem,
  useToast: useMToast
} = window.ACKODesignSystem_cdd7cc;
const MI = window.AckoIcon;
const APP_FAQ = [{
  value: "cover",
  trigger: "What does comprehensive cover include?",
  content: "Comprehensive cover includes own damage, third-party liability, personal accident, and optional add-ons like zero depreciation and roadside assistance."
}, {
  value: "claim",
  trigger: "How fast are claims settled?",
  content: "Most motor claims are settled within 48 hours when documents are complete. Health cashless claims are approved at the hospital desk in minutes."
}, {
  value: "renew",
  trigger: "Can I change my renewal date?",
  content: "Yes. Open your policy, choose Manage renewal, and pick a date within 30 days of expiry. We'll send reminders before auto-debit."
}];
function AppSectionLabel({
  children
}) {
  return /*#__PURE__*/React.createElement(MT, {
    textStyle: "body-sm-medium",
    color: "secondary",
    style: {
      marginBottom: 8
    }
  }, children);
}
function HomeScreen() {
  const {
    toast
  } = useMToast();
  const [tripDate, setTripDate] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.svg",
    alt: "ACKO",
    style: {
      height: 20
    }
  }), /*#__PURE__*/React.createElement(MBadge, {
    color: "purple",
    size: "sm"
  }, "DS 2.0")), /*#__PURE__*/React.createElement(MSurface, {
    variant: "brand",
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(MBadge, {
    color: "green",
    size: "sm"
  }, "Updated components"), /*#__PURE__*/React.createElement(MT, {
    textStyle: "heading-xl",
    color: "static"
  }, "Insurance that feels simple"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement(MBtn, {
    variant: "primary-on-dark",
    size: "md",
    fullWidth: true,
    onClick: () => toast.info("Plans coming right up")
  }, "Explore plans")))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(AppSectionLabel, null, "Quick actions"), /*#__PURE__*/React.createElement(MCard, {
    variant: "primary"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
      padding: 16
    }
  }, /*#__PURE__*/React.createElement(MTile, {
    icon: /*#__PURE__*/React.createElement(MI, {
      name: "Car",
      size: 28
    }),
    label: "Motor",
    subtitle: "2 policies",
    variant: "tile",
    size: "md",
    onTap: () => toast("Motor policies")
  }), /*#__PURE__*/React.createElement(MTile, {
    icon: /*#__PURE__*/React.createElement(MI, {
      name: "Heart",
      size: 28
    }),
    label: "Health",
    subtitle: "Family",
    variant: "tile",
    size: "md",
    badgeCount: 1,
    onTap: () => toast("Health policy")
  }), /*#__PURE__*/React.createElement(MTile, {
    icon: /*#__PURE__*/React.createElement(MI, {
      name: "Plane",
      size: 28
    }),
    label: "Travel",
    variant: "tile",
    size: "md",
    onTap: () => toast("Travel")
  }), /*#__PURE__*/React.createElement(MTile, {
    icon: /*#__PURE__*/React.createElement(MI, {
      name: "Shield",
      size: 28
    }),
    label: "Life",
    variant: "tile",
    size: "md",
    locked: true,
    onTap: () => toast.warning("Complete KYC to unlock Life")
  })))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(AppSectionLabel, null, "Book cover"), /*#__PURE__*/React.createElement(MCard, {
    variant: "secondary"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(MT, {
    textStyle: "body-lg-medium"
  }, "When does your trip start?"), /*#__PURE__*/React.createElement(MDate, {
    label: "Trip start date",
    value: tripDate,
    onChange: setTripDate,
    minDate: new Date()
  }), /*#__PURE__*/React.createElement(MBtn, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: () => tripDate ? toast.success("Quote ready", {
      description: "Travel cover from ₹249"
    }) : toast.error("Pick a trip start date")
  }, "Get a quote")))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(AppSectionLabel, null, "FAQs"), /*#__PURE__*/React.createElement(MCard, {
    variant: "secondary"
  }, /*#__PURE__*/React.createElement(MAcc, {
    type: "single",
    defaultValue: "cover"
  }, APP_FAQ.map(f => /*#__PURE__*/React.createElement(MAccItem, {
    key: f.value,
    value: f.value,
    title: f.trigger
  }, f.content))))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/HomeScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.AccordionItem = __ds_scope.AccordionItem;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.CounterBadge = __ds_scope.CounterBadge;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.IconTile = __ds_scope.IconTile;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.TableHeader = __ds_scope.TableHeader;

__ds_ns.TableBody = __ds_scope.TableBody;

__ds_ns.TableRow = __ds_scope.TableRow;

__ds_ns.TableHead = __ds_scope.TableHead;

__ds_ns.TableCell = __ds_scope.TableCell;

__ds_ns.TableCaption = __ds_scope.TableCaption;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Progress = __ds_scope.Progress;

__ds_ns.ToastProvider = __ds_scope.ToastProvider;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Form = __ds_scope.Form;

__ds_ns.FormItem = __ds_scope.FormItem;

__ds_ns.FormLabel = __ds_scope.FormLabel;

__ds_ns.FormMessage = __ds_scope.FormMessage;

__ds_ns.InputGroup = __ds_scope.InputGroup;

__ds_ns.Label = __ds_scope.Label;

__ds_ns.OtpInput = __ds_scope.OtpInput;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ScrollArea = __ds_scope.ScrollArea;

__ds_ns.Separator = __ds_scope.Separator;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Surface = __ds_scope.Surface;

__ds_ns.BottomNav = __ds_scope.BottomNav;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Navbar = __ds_scope.Navbar;

__ds_ns.NavigationWizard = __ds_scope.NavigationWizard;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Steps = __ds_scope.Steps;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.Calendar = __ds_scope.Calendar;

__ds_ns.DateInput = __ds_scope.DateInput;

__ds_ns.Dropdown = __ds_scope.Dropdown;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Slider = __ds_scope.Slider;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Toggle = __ds_scope.Toggle;

__ds_ns.ToggleGroup = __ds_scope.ToggleGroup;

__ds_ns.ToggleGroupItem = __ds_scope.ToggleGroupItem;

__ds_ns.Typography = __ds_scope.Typography;

})();
