type LoadingBlockProps = {
  text?: string;
};

export default function LoadingBlock({ text = 'Загрузка...' }: LoadingBlockProps) {
  return (
    <div className="loading-block" role="status" aria-live="polite">
      <span className="loading-block-spinner" />
      <span>{text}</span>
    </div>
  );
}

