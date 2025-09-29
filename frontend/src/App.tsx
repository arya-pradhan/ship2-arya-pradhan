import { useQuery, useQueryClient } from '@tanstack/react-query'
import { listItems } from './lib/api'
import { ItemList } from './components/ItemList'
import { AddItem } from './components/AddItem'
import { ErrorBoundary } from './components/ErrorBoundary'

export default function App() {
  const queryClient = useQueryClient()
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['items'],
    queryFn: listItems,
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  })

  return (
    <ErrorBoundary>
      <div style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'system-ui, sans-serif', padding: '0 1rem' }}>
        <h1 style={{ textAlign: 'center', color: '#333' }}>Edge Boot</h1>
        
        <ErrorBoundary>
          <AddItem onAdded={() => queryClient.invalidateQueries({ queryKey: ['items'] })} />
        </ErrorBoundary>

        <ErrorBoundary>
          {isLoading && (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Loading items…</p>
            </div>
          )}
          
          {isError && (
            <div style={{ 
              padding: '1rem', 
              border: '1px solid #ff6b6b', 
              borderRadius: '8px', 
              backgroundColor: '#fff5f5',
              margin: '1rem 0'
            }}>
              <p style={{ color: '#ff6b6b', margin: '0 0 1rem 0' }}>
                Failed to load items: {error instanceof Error ? error.message : 'Unknown error'}
              </p>
              <button 
                onClick={() => refetch()}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Retry
              </button>
            </div>
          )}
          
          {data && <ItemList items={data} />}
        </ErrorBoundary>
      </div>
    </ErrorBoundary>
  )
}


