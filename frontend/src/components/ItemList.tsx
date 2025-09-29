import type { Item } from '../types'

export function ItemList({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem 1rem',
        color: '#666',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #e9ecef'
      }}>
        <p style={{ margin: 0, fontSize: '1.1rem' }}>No items yet.</p>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
          Add your first item above to get started!
        </p>
      </div>
    )
  }

  return (
    <div style={{ 
      backgroundColor: '#fff',
      borderRadius: '8px',
      border: '1px solid #e9ecef',
      overflow: 'hidden'
    }}>
      <div style={{ 
        padding: '1rem',
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #e9ecef',
        fontWeight: '600',
        color: '#495057'
      }}>
        Items ({items.length})
      </div>
      <ul style={{ padding: 0, listStyle: 'none', margin: 0 }}>
        {items.map((it, index) => (
          <li 
            key={it.id} 
            style={{ 
              padding: '1rem',
              borderBottom: index < items.length - 1 ? '1px solid #e9ecef' : 'none',
              backgroundColor: index % 2 === 0 ? '#fff' : '#f8f9fa',
              transition: 'background-color 0.2s ease'
            }}
          >
            <div style={{ 
              fontSize: '1rem',
              lineHeight: '1.4',
              marginBottom: '0.5rem',
              wordBreak: 'break-word'
            }}>
              {it.text}
            </div>
            <small style={{ 
              color: '#6c757d',
              fontSize: '0.875rem'
            }}>
              {new Date(it.created_at).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>
    </div>
  )
}


