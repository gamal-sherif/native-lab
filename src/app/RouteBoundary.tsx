import { Component, type ReactNode } from "react";
import { tr } from "../locales/ui";

export class RouteBoundary extends Component<
  { children: ReactNode; language: string },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    const { language } = this.props;
    return this.state.error ? (
      <section className="panel padded stack" role="alert">
        <h2>
          {tr(language, "This page could not load", "تعذر تحميل هذه الصفحة")}
        </h2>
        <p>
          {tr(
            language,
            "Try reloading once. If you are offline, reconnect to download the current release. Your stored progress is not reset.",
            "جرّب إعادة التحميل. إذا كنت دون اتصال، اتصل بالإنترنت لتنزيل الإصدار الحالي. لن يُحذف تقدمك المحفوظ.",
          )}
        </p>
        <div className="flex wrap">
          <button className="primary" onClick={() => location.reload()}>
            {tr(language, "Reload page", "أعد تحميل الصفحة")}
          </button>
          <a className="sub" href="#overview">
            {tr(language, "Back to overview", "العودة إلى النظرة العامة")}
          </a>
        </div>
      </section>
    ) : (
      this.props.children
    );
  }
}
export function RouteLoading({ language }: { language: string }) {
  return (
    <div className="panel padded routeLoading" role="status">
      <span aria-hidden="true" className="routeLoadingDot" />
      {tr(language, "Loading page…", "جارٍ تحميل الصفحة…")}
    </div>
  );
}
