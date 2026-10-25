"use client";
import { useRef } from "react";
import { Icon } from "./icon";
export function VideoButton({
  title,
  src = "",
  className = "",
  children,
}: {
  title: string;
  src?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    dialog.current?.close();
    trigger.current?.focus();
  };
  return (
    <>
      <button
        ref={trigger}
        className={className}
        onClick={() => {
          dialog.current?.showModal();
          const video = dialog.current?.querySelector("video");
          if (video) void video.play().catch(() => { /* Native controls remain available. */ });
        }}
        aria-label={title}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`video-${title.replace(/\W/g, "")}`}
        onClose={() => {
          dialog.current?.querySelector("video")?.pause();
          trigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="dialog-content">
          <button
            autoFocus
            className="icon-button dialog-close"
            onClick={close}
            aria-label="Close video"
          >
            <Icon name="close" />
          </button>
          <span className="eyebrow">EDIFX / SCREENING ROOM</span>
          <h2 id={`video-${title.replace(/\W/g, "")}`}>{title}</h2>
          {src ? (
            <video controls preload="none" playsInline src={src} />
          ) : (
            <>
              <div className="placeholder-play">
                <Icon name="film" />
              </div>
              <p>
                {title === "Watch Showreel"
                  ? "The showreel is not available yet."
                  : "This is a concept project. A project video has not been supplied yet."}
              </p>
              <p className="muted">
                Still imagery is for visual direction only.
              </p>
              <button className="button primary" onClick={close}>
                Back to the site
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
