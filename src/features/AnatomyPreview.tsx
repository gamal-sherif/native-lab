import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { Prop, Reference } from "../content/reference";
import {
  Bell,
  Bluetooth,
  CheckCircle2,
  ChevronRight,
  RefreshCcw,
  Search,
  Wifi,
} from "lucide-react";

const ROW_COLORS = [
  "#5e5ce6",
  "#30b0c7",
  "#ff9f0a",
  "#af52de",
  "#34c759",
  "#ff375f",
];

function StatusIcons() {
  return (
    <span className="iphoneStatusIcons" aria-hidden="true">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
        <rect x="0" y="7" width="3" height="4" rx="1" />
        <rect x="4.5" y="5" width="3" height="6" rx="1" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
        <rect x="13.5" y="0" width="3" height="11" rx="1" />
      </svg>
      <svg
        width="15"
        height="11"
        viewBox="0 0 15 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M1.2 3.7a9.2 9.2 0 0 1 12.6 0" />
        <path d="M3.6 6.1a5.8 5.8 0 0 1 7.8 0" />
        <circle cx="7.5" cy="9" r="1.1" fill="currentColor" stroke="none" />
      </svg>
      <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
        <rect
          x="0.75"
          y="0.75"
          width="21"
          height="10.5"
          rx="3"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="2.5"
          y="2.5"
          width="16.5"
          height="7"
          rx="1.6"
          fill="currentColor"
        />
        <path
          d="M23.2 4.2v3.6c.9-.3 1.4-1 1.4-1.8s-.5-1.5-1.4-1.8Z"
          fill="currentColor"
          fillOpacity="0.5"
        />
      </svg>
    </span>
  );
}

export type AnatomyCallbackEvent = { name: string; detail: string };

export function IphonePreview({
  reference: r,
  property: f,
  value,
  draft,
  onEvent,
}: {
  reference: Reference;
  property: Prop;
  value: string;
  draft?: Record<string, string>;
  onEvent?: (event: AnatomyCallbackEvent) => void;
}) {
  const applyNativeValues = r.name === "StatusBar";
  const v = (name: string, start: string) =>
    draft?.[name] ??
    (f.name === name && f.values && (applyNativeValues || !f.native)
      ? value
      : start);
  const statusHidden =
    r.name === "StatusBar" && v("hidden", "false") === "true";
  const statusStyle =
    r.name === "StatusBar" ? v("barStyle", "default") : "default";
  const statusTone =
    statusStyle === "light-content"
      ? "light"
      : statusStyle === "dark-content"
        ? "dark"
        : undefined;
  return (
    <div className="iphonePreview">
      <div className="iphoneStage">
        <div className="iphoneDevice">
          <span className="iphoneSideBtn action" aria-hidden="true" />
          <span className="iphoneSideBtn volUp" aria-hidden="true" />
          <span className="iphoneSideBtn volDown" aria-hidden="true" />
          <span className="iphoneSideBtn power" aria-hidden="true" />
          <div
            className="iphoneScreen"
            data-status-tone={statusTone}
            data-status-hidden={statusHidden ? "true" : undefined}
          >
            <div className="iphoneStatus" aria-hidden="true">
              <span className="iphoneClock">9:41</span>
              <span className="iphoneIsland" />
              <StatusIcons />
            </div>
            <div
              className="iphoneViewport"
              role="group"
              aria-label={`${r.name} iPhone preview. ${f.name}: ${value}.`}
            >
              <Screen
                reference={r}
                property={f}
                value={value}
                draft={draft}
                onEvent={onEvent}
              />
            </div>
            <div className="iphoneHome" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </div>
      {f.native && (
        <p className="iphoneNativeNote">
          Native-only property · behavior shown as an illustrative preview
        </p>
      )}
    </div>
  );
}

function IosPage({
  title,
  subtitle,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={"iosPage " + className}>
      <div className="iosLargeTitle">
        <strong>{title}</strong>
        {subtitle && <span>{subtitle}</span>}
      </div>
      {children}
    </div>
  );
}

function EmptyState({ label = "No items yet" }: { label?: string }) {
  return (
    <div className="iosEmptyState">
      <span className="iosEmptyIcon" aria-hidden="true">
        <Search size={22} />
      </span>
      <strong>{label}</strong>
      <small>ListEmptyComponent</small>
    </div>
  );
}

function Row({
  title,
  meta,
  index,
}: {
  title: string;
  meta?: string;
  index: number;
}) {
  return (
    <div className="iosRow">
      <span
        className="iosRowIcon"
        style={{ background: ROW_COLORS[index % ROW_COLORS.length] }}
        aria-hidden="true"
      >
        {index + 1}
      </span>
      <span className="iosRowText">
        <strong>{title}</strong>
        {meta && <small>{meta}</small>}
      </span>
      <ChevronRight size={15} className="iosRowChevron" aria-hidden="true" />
    </div>
  );
}

function Screen({
  reference: r,
  property: f,
  value,
  draft,
  onEvent,
}: {
  reference: Reference;
  property: Prop;
  value: string;
  draft?: Record<string, string>;
  onEvent?: (event: AnatomyCallbackEvent) => void;
}) {
  const applyNativeValues = r.name === "StatusBar";
  const v = (name: string, start: string) =>
    draft?.[name] ??
    (f.name === name && f.values && (applyNativeValues || !f.native)
      ? value
      : start);
  const n = (name: string, start: number) => Number(v(name, String(start)));
  const name = r.name;
  const emit = (eventName: string, detail: string) =>
    onEvent?.({ name: eventName, detail });
  const [text, setText] = useState("");
  const [clicks, setClicks] = useState(0);
  const switchValue = v("value", "false") === "true";
  const [toggle, setToggle] = useState(switchValue);
  useEffect(() => {
    if (name === "Switch") setToggle(switchValue);
  }, [name, switchValue]);
  const [refreshes, setRefreshes] = useState(0);

  if (name === "View") {
    const dir = v("flexDirection", "column");
    const justify = v("justifyContent", "flex-start");
    const align = v("alignItems", "stretch");
    return (
      <IosPage title="Layout">
        <div
          className="iosFlexStage"
          style={{
            flexDirection: dir as CSSProperties["flexDirection"],
            justifyContent: justify,
            alignItems: align,
          }}
        >
          {["One", "Two", "Three"].map((label, i) => (
            <span className={"iosFlexTile tile" + i} key={label}>
              {label}
            </span>
          ))}
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>flexDirection</span>
            <b>{dir}</b>
          </div>
          <div className="iosInfoRow">
            <span>justifyContent</span>
            <b>{justify}</b>
          </div>
          <div className="iosInfoRow">
            <span>alignItems</span>
            <b>{align}</b>
          </div>
        </div>
        <div className="iosCaption">
          The flex container fills the phone screen and reflows its children.
        </div>
      </IosPage>
    );
  }

  if (name === "Text") {
    const lines = n("numberOfLines", 0);
    const selectable = v("selectable", "false") === "true";
    const textStyle: CSSProperties = {
      fontSize: n("fontSize", 20),
      fontWeight: 400,
      lineHeight: 1.38,
      display: "-webkit-box",
      WebkitBoxOrient: "vertical",
      WebkitLineClamp: lines || undefined,
      overflow: "hidden",
      userSelect: selectable ? "text" : "none",
      cursor: selectable ? "text" : "default",
    };
    return (
      <IosPage title="Typography">
        <div className="iosTextCard">
          <span className="iosKicker">QUICK READ</span>
          <p className="iosArticleText" style={textStyle}>
            Text styles, nesting and line limits help a reader understand the
            interface. Try increasing the font size.
          </p>
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>fontSize</span>
            <b>{n("fontSize", 20)} pt</b>
          </div>
          <div className="iosInfoRow">
            <span>numberOfLines</span>
            <b>{lines === 0 ? "unlimited" : lines}</b>
          </div>
          <div className="iosInfoRow">
            <span>selectable</span>
            <b>{selectable ? "true" : "false"}</b>
          </div>
        </div>
        <div className="iosCaption">
          {selectable
            ? "Press and drag to select the paragraph text."
            : "Text selection is disabled."}
        </div>
      </IosPage>
    );
  }

  if (name === "TextInput") {
    const multiline = v("multiline", "false") === "true";
    const secure = v("secureTextEntry", "false") === "true";
    const editable = v("editable", "true") !== "false";
    const placeholder = v("placeholder", "Email address");
    const maxLength = n("maxLength", 30);
    return (
      <IosPage title="Sign in">
        <div className="iosFormCard">
          <label className="iosFieldLabel">
            {secure ? "Password" : "Email or text"}
          </label>
          {multiline ? (
            <textarea
              className="iosInput iosTextarea"
              aria-label="Sample input"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                emit("onChangeText", e.target.value);
              }}
              maxLength={maxLength}
              placeholder={placeholder}
              disabled={!editable}
            />
          ) : (
            <input
              className="iosInput"
              aria-label="Sample input"
              type={secure ? "password" : "text"}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                emit("onChangeText", e.target.value);
              }}
              maxLength={maxLength}
              placeholder={placeholder}
              disabled={!editable}
            />
          )}
          <div className="iosFieldMeta">
            <span>
              {text.length} / {maxLength}
            </span>
            <span>{editable ? "Editable" : "Not editable"}</span>
          </div>
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>placeholder</span>
            <b>{placeholder}</b>
          </div>
          <div className="iosInfoRow">
            <span>maxLength</span>
            <b>{maxLength}</b>
          </div>
          <div className="iosInfoRow">
            <span>secureTextEntry</span>
            <b>{secure ? "true" : "false"}</b>
          </div>
        </div>
        <div className="iosCaption">
          {editable
            ? "Tap the field and type on your keyboard."
            : "editable: false prevents typing."}
        </div>
      </IosPage>
    );
  }

  if (
    name === "Button" ||
    name === "Pressable" ||
    name === "TouchableOpacity"
  ) {
    const disabled = v("disabled", "false") === "true";
    const label = name === "Button" ? v("title", "Continue") : "Continue";
    return (
      <IosPage title={name === "TouchableOpacity" ? "Touchable" : name}>
        <div className="iosActionCard">
          <span className="iosActionMark" aria-hidden="true">
            <CheckCircle2 size={24} />
          </span>
          <strong>Ready when you are</strong>
          <p>Tap the button below to trigger onPress.</p>
        </div>
        <button
          type="button"
          className="iosPrimaryButton"
          disabled={disabled}
          onClick={() => {
            setClicks((x) => x + 1);
            emit("onPress", `${label} pressed`);
          }}
          style={
            {
              "--press-opacity": v("activeOpacity", "0.2"),
              "--disabled-opacity": disabled ? 0.45 : 1,
            } as CSSProperties
          }
        >
          {label}
        </button>
        <div className="iosPressCount">
          Pressed <b>{clicks}</b> {clicks === 1 ? "time" : "times"}
        </div>
        <div className="iosCaption">
          {name === "TouchableOpacity"
            ? `activeOpacity: ${v("activeOpacity", "0.2")} · opacity feedback on press`
            : disabled
              ? "disabled: true · presses are ignored"
              : "Connected to onPress"}
        </div>
      </IosPage>
    );
  }

  if (
    ["FlatList", "ScrollView", "SectionList", "VirtualizedList"].includes(name)
  ) {
    const horizontal = v("horizontal", "false") === "true";
    const scrollEnabled = v("scrollEnabled", "true") !== "false";
    const columns = Math.max(1, Math.min(3, n("numColumns", 1)));
    const empty = v("ListEmptyComponent", "visible") === "empty";
    const items = Array.from({ length: 12 }, (_, i) => i + 1);
    const title =
      name === "SectionList"
        ? "Sections"
        : name === "ScrollView"
          ? "Discover"
          : name === "VirtualizedList"
            ? "Feed"
            : "Items";

    if (name === "SectionList") {
      return (
        <IosPage title={title} className="iosListPage">
          <div className="iosListScroll">
            {[1, 2].map((group) => (
              <div className="iosListSection" key={group}>
                <div className="iosSectionHeader">Group {group}</div>
                <div className="iosInsetGroup">
                  {items.slice((group - 1) * 4, group * 4).map((item) => (
                    <Row
                      key={item}
                      index={item - 1}
                      title={`Item ${item}`}
                      meta={group === 1 ? "Section row" : "Grouped row"}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="iosCaption">
            renderSectionHeader · renderItem · grouped rows
          </div>
        </IosPage>
      );
    }

    if (horizontal && name !== "SectionList") {
      return (
        <IosPage title={title} className="iosListPage">
          {empty ? (
            <EmptyState />
          ) : (
            <div
              className="iosHScroll"
              style={{ overflowX: scrollEnabled ? "auto" : "hidden" }}
            >
              {items.map((item) => (
                <div className="iosHCard" key={item}>
                  <span
                    className="iosHCardArt"
                    style={{
                      background: ROW_COLORS[(item - 1) % ROW_COLORS.length],
                    }}
                  >
                    {item}
                  </span>
                  <strong>Item {item}</strong>
                  <small>
                    {name === "ScrollView" ? "ScrollView card" : "Virtual cell"}
                  </small>
                </div>
              ))}
            </div>
          )}
          <div className="iosCaption">
            {`horizontal: true · scrollEnabled: ${scrollEnabled}`}
          </div>
        </IosPage>
      );
    }

    if (empty) {
      return (
        <IosPage title={title} className="iosListPage">
          <EmptyState />
          <div className="iosCaption">ListEmptyComponent is visible</div>
        </IosPage>
      );
    }

    if (name === "FlatList" && columns > 1) {
      return (
        <IosPage title={title} className="iosListPage">
          <div
            className="iosListScroll iosGridList"
            style={{
              overflowY: scrollEnabled ? "auto" : "hidden",
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {items.slice(0, 9).map((item) => (
              <div className="iosGridCell" key={item}>
                <span
                  className="iosRowIcon"
                  style={{
                    background: ROW_COLORS[(item - 1) % ROW_COLORS.length],
                  }}
                  aria-hidden="true"
                >
                  {item}
                </span>
                <strong>Item {item}</strong>
                <small>Cell</small>
              </div>
            ))}
          </div>
          <div className="iosCaption">
            {`numColumns: ${columns} · vertical rows`}
          </div>
        </IosPage>
      );
    }

    return (
      <IosPage title={title} className="iosListPage">
        <div
          className="iosListScroll"
          style={{ overflowY: scrollEnabled ? "auto" : "hidden" }}
        >
          <div className="iosInsetGroup">
            {items.map((item) => (
              <Row
                key={item}
                index={item - 1}
                title={`Item ${item}`}
                meta={
                  name === "ScrollView"
                    ? "Mounted child"
                    : name === "VirtualizedList"
                      ? "Virtualized row"
                      : "Rendered by renderItem"
                }
              />
            ))}
          </div>
        </div>
        <div className="iosCaption">
          {name === "ScrollView"
            ? `horizontal: false · scrollEnabled: ${scrollEnabled}`
            : "Scroll inside the phone screen"}
        </div>
      </IosPage>
    );
  }

  if (name === "Image") {
    const mode = v("resizeMode", "cover");
    const preserveAspectRatio =
      mode === "stretch"
        ? "none"
        : mode === "cover"
          ? "xMidYMid slice"
          : "xMidYMid meet";
    return (
      <IosPage title="Photo">
        <div className="iosPhotoFrame">
          <svg
            role="img"
            aria-label="Local illustration"
            viewBox="0 0 200 150"
            preserveAspectRatio={preserveAspectRatio}
            style={{
              width: mode === "center" ? "58%" : "100%",
              height: mode === "center" ? "58%" : "100%",
            }}
          >
            <title>Alpine lake at sunset</title>
            <rect width="200" height="150" fill="#52498b" />
            {["#7365bc", "#a887e1", "#e3a0cc", "#ffb699"].map((fill, i) => (
              <rect
                key={fill}
                y={22 + i * 20}
                height={21}
                width="200"
                fill={fill}
              />
            ))}
            <circle cx="145" cy="55" r="24" fill="#ffe5ac" />
            <path fill="#efbccf" d="M0 41h38v-4h13v4h16v3H0zm115 8h66v3h-66z" />
            <path
              fill="#7361ab"
              d="M0 95V60L32 78 76 38 116 84 152 63 200 93Z"
            />
            <path fill="#f9d6e2" d="M55 57L76 38 94 59 74 49 71 57 68 51Z" />
            <path
              fill="#443e85"
              d="M0 101V51L81 100 126 84 145 90 200 55V105Z"
            />
            <path fill="#ac98ea" d="M0 99H200V150H0Z" />
            <path
              stroke="#ffe0bd"
              strokeWidth="2"
              d="M135 102h19m-26 5h23m-13 6h18m-35 6h26m-12 6h18"
            />
            <path fill="#24254d" d="M0 108L114 150H0ZM200 92L125 150H200Z" />
            {[4, 20, 42, 59, 184, 197].map((x, i) => (
              <path
                key={x}
                transform={`translate(${x} ${i > 3 ? 114 : 116 + x * 0.38})`}
                fill="#24254d"
                d="M-12 0L-5 -17H-9L-3 -29H-6L0 -45 6 -29H3L9 -17H5L12 0Z"
              />
            ))}
          </svg>
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>resizeMode</span>
            <b>{mode}</b>
          </div>
          <div className="iosInfoRow">
            <span>source</span>
            <b>local illustration</b>
          </div>
        </div>
        <div className="iosCaption">
          {mode === "cover"
            ? "The image fills its bounds and crops the overflow."
            : mode === "contain"
              ? "The whole image stays visible inside its bounds."
              : mode === "stretch"
                ? "The image stretches to fill both dimensions."
                : "The image renders at its natural size in the center."}
        </div>
      </IosPage>
    );
  }

  if (name === "Switch") {
    const disabled = v("disabled", "false") === "true";
    const on = toggle;
    return (
      <IosPage title="Settings">
        <div className="iosSettingsGroup">
          <div className="iosSettingsRow">
            <span className="iosRowGlyph purple" aria-hidden="true">
              <Bell size={15} />
            </span>
            <span className="iosRowLabel">Notifications</span>
            <button
              type="button"
              role="switch"
              className={
                "iosSwitch" + (on ? " on" : "") + (disabled ? " disabled" : "")
              }
              aria-checked={on}
              aria-label="Sample switch"
              disabled={disabled}
              onClick={() => {
                const next = !toggle;
                setToggle(next);
                emit("onValueChange", String(next));
              }}
            >
              <span />
            </button>
          </div>
          <div className="iosSettingsRow">
            <span className="iosRowGlyph blue" aria-hidden="true">
              <Wifi size={15} />
            </span>
            <span className="iosRowLabel">Wi-Fi</span>
            <span className="iosRowValue">Home</span>
          </div>
          <div className="iosSettingsRow">
            <span className="iosRowGlyph green" aria-hidden="true">
              <Bluetooth size={15} />
            </span>
            <span className="iosRowLabel">Bluetooth</span>
            <span className="iosRowValue">On</span>
          </div>
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>value</span>
            <b>{on ? "true" : "false"}</b>
          </div>
          <div className="iosInfoRow">
            <span>disabled</span>
            <b>{disabled ? "true" : "false"}</b>
          </div>
        </div>
        <div className="iosCaption">
          {disabled
            ? "disabled: true keeps the switch locked."
            : "Tap the switch to test onValueChange."}
        </div>
      </IosPage>
    );
  }

  if (name === "ActivityIndicator") {
    const animating = v("animating", "true") === "true";
    const large = v("size", "small") === "large";
    const color = v("color", "#6844d8");
    return (
      <IosPage title="Loading">
        <div className="iosCenterCard">
          {animating ? (
            <div
              role="status"
              aria-label="Loading"
              className="iosSpinner"
              style={{
                width: large ? 54 : 32,
                height: large ? 54 : 32,
                borderTopColor: color,
              }}
            />
          ) : (
            <div className="iosDone">
              <CheckCircle2 size={large ? 52 : 34} />
            </div>
          )}
          <strong>
            {animating ? "Loading your content" : "All caught up"}
          </strong>
          <span>{animating ? "animating: true" : "animating: false"}</span>
        </div>
        <div className="iosInfoCard">
          <div className="iosInfoRow">
            <span>size</span>
            <b>{v("size", "small")}</b>
          </div>
          <div className="iosInfoRow">
            <span>color</span>
            <b>
              <i
                className="iosColorDot"
                style={{ background: color }}
                aria-hidden="true"
              />
              {color}
            </b>
          </div>
        </div>
        <div className="iosCaption">
          {animating
            ? "A native activity spinner appears while work is in progress."
            : "The spinner stops when animating is false."}
        </div>
      </IosPage>
    );
  }

  if (name === "Modal") {
    const visible = v("visible", "true") === "true";
    const transparent = v("transparent", "false") === "true";
    return (
      <IosPage title="Home" className="iosModalPage">
        <div className="iosHomeHero">
          <span className="iosHomeBadge">iOS preview</span>
          <strong>Good morning</strong>
          <p>Your app stays visible behind a modal sheet.</p>
        </div>
        <div className="iosInsetGroup">
          <Row index={0} title="Today's lesson" meta="Flexbox layout" />
          <Row index={1} title="Practice queue" meta="12 tasks" />
          <Row index={2} title="Progress" meta="17 of 100 lessons" />
        </div>
        {visible && (
          <div
            className={"iosModalBackdrop" + (transparent ? " clear" : "")}
            aria-label="Sample modal"
            role="dialog"
          >
            <div className="iosSheet">
              <span className="iosGrabber" aria-hidden="true" />
              <strong>New message</strong>
              <p>
                A modal presents content over the current screen until the user
                dismisses it.
              </p>
              <div className="iosSheetActions">
                <span>Not now</span>
                <b>Continue</b>
              </div>
            </div>
          </div>
        )}
        <div className="iosCaption">
          {visible
            ? `visible: true · transparent: ${transparent}`
            : "visible: false · the home screen is interactive again"}
        </div>
      </IosPage>
    );
  }

  if (name === "RefreshControl") {
    const refreshing = v("refreshing", "true") === "true";
    return (
      <IosPage title="Inbox" className="iosListPage">
        <div className="iosListScroll">
          <div className={"iosRefreshBanner" + (refreshing ? " active" : "")}>
            {refreshing ? (
              <span className="iosMiniSpinner" aria-hidden="true" />
            ) : (
              <CheckCircle2 size={17} aria-hidden="true" />
            )}
            <span>{refreshing ? "Refreshing…" : "Up to date"}</span>
          </div>
          <div className="iosInsetGroup">
            <Row index={0} title="Design review" meta="Updated 2 minutes ago" />
            <Row index={1} title="New lesson available" meta="Flexbox layout" />
            <Row
              index={2}
              title="Weekly progress"
              meta="17 lessons completed"
            />
            <Row
              index={3}
              title="Flashcard reminder"
              meta="24 cards due today"
            />
            <Row index={4} title="Project checkpoint" meta="Todo app step 2" />
          </div>
        </div>
        <div className="iosRefreshFoot">
          <button
            type="button"
            className="iosTintButton"
            onClick={() => {
              setRefreshes((x) => x + 1);
              emit("onRefresh", "Refresh requested");
            }}
          >
            <RefreshCcw size={14} aria-hidden="true" />
            Refresh · {refreshes}
          </button>
          <span className="iosCaption">
            refreshing: {refreshing ? "true" : "false"}
          </span>
        </div>
      </IosPage>
    );
  }

  if (name === "SafeAreaView") {
    return (
      <IosPage title="Safe area">
        <div className="iosSafeStage">
          <div className="iosSafeBand">
            <span>Unsafe top inset</span>
            <span>status bar</span>
          </div>
          <div className="iosSafeContent">
            <span className="iosSafeLock" aria-hidden="true">
              <CheckCircle2 size={22} />
            </span>
            <strong>App content</strong>
            <p>
              Keeps important content inside the safe region between the system
              bars.
            </p>
          </div>
          <div className="iosSafeBand bottom">
            <span>Unsafe bottom inset</span>
            <span>home indicator</span>
          </div>
        </div>
        <div className="iosCaption">
          Inset values depend on the device and system UI.
        </div>
      </IosPage>
    );
  }

  if (name === "KeyboardAvoidingView") {
    const enabled = v("enabled", "true") === "true";
    const keys = [
      ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
      ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
      ["⇧", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
    ];
    return (
      <IosPage title="Message" className="iosKeyboardPage">
        <div className="iosKeyboardCaption">
          {enabled
            ? "avoidance enabled · the composer stays above the keyboard"
            : "avoidance disabled · the keyboard covers the composer"}
        </div>
        <div className="iosMessageArea">
          <div className="iosBubble left">Hey! How is the course going?</div>
          <div className="iosBubble right">Almost done with Flexbox.</div>
          <div className="iosComposer">
            <span>Message</span>
            <button type="button" tabIndex={-1}>
              Send
            </button>
          </div>
        </div>
        <div
          className={"iosKeyboard" + (enabled ? "" : " overlay")}
          aria-hidden="true"
        >
          {keys.map((row, i) => (
            <div className="iosKeyRow" key={i}>
              {row.map((key) => (
                <span
                  className={"iosKey" + (key.length > 1 ? " wide" : "")}
                  key={key}
                >
                  {key}
                </span>
              ))}
            </div>
          ))}
          <div className="iosKeyRow">
            <span className="iosKey small">123</span>
            <span className="iosKey space">space</span>
            <span className="iosKey small">return</span>
          </div>
        </div>
      </IosPage>
    );
  }

  if (name === "StatusBar") {
    const barStyle = v("barStyle", "default");
    const hidden = v("hidden", "false") === "true";
    return (
      <IosPage title="StatusBar">
        <div className="iosSettingsGroup">
          <div className="iosSettingsRow">
            <span className="iosRowLabel">barStyle</span>
            <span className="iosRowValue">{barStyle}</span>
          </div>
          <div className="iosSettingsRow">
            <span className="iosRowLabel">hidden</span>
            <span className="iosRowValue">{hidden ? "true" : "false"}</span>
          </div>
          <div className="iosSettingsRow">
            <span className="iosRowLabel">animated</span>
            <span className="iosRowValue">
              {f.name === "animated" ? value : "false"}
            </span>
          </div>
        </div>
        <div className="iosActionCard compact">
          <span className="iosActionMark" aria-hidden="true">
            <CheckCircle2 size={22} />
          </span>
          <strong>Look at the top of the screen</strong>
          <p>
            barStyle changes the clock and icon tint, hidden removes them, and
            the Dynamic Island stays visible.
          </p>
        </div>
        <div className="iosCaption">
          StatusBar configures the system status bar; native rendering varies by
          device.
        </div>
      </IosPage>
    );
  }

  return (
    <IosPage title={name}>
      <EmptyState label="Preview unavailable" />
    </IosPage>
  );
}
