export default function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div data-breadcrumb="wrap" style={{
      maxWidth: 'var(--container-w)', margin: '0 auto', padding: '10px 20px',
      fontSize: 11, color: 'var(--text-tertiary)'
    }}>
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' › '}
          {item.href ? (
            <a href={item.href} style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}>
              {item.label}
            </a>
          ) : (
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
