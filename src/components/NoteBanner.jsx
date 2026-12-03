export default function NoteBanner({ children, onRetry, lastTry, retrying }) {
  return (
    <div className="note-banner" role="status">
      <p>{children}</p>
      <div className="note-banner__actions">
        {onRetry && (
          <button type="button" className="btn btn--secondary" onClick={onRetry} disabled={retrying} style={{ height: 44 }}>
            {retrying ? '正在重试…' : '重试连接'}
          </button>
        )}
        {lastTry && <span className="note-banner__time">上次尝试：{lastTry}</span>}
      </div>
    </div>
  );
}
