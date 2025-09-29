import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createItem } from '../lib/api'
import { useState } from 'react'
import type { Item } from '../types'

export function AddItem({ onAdded }: { onAdded: () => void }) {
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: createItem,
    onMutate: async (newText) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['items'] })

      // Snapshot the previous value
      const previousItems = queryClient.getQueryData<Item[]>(['items'])

      // Optimistically update to the new value
      const optimisticItem: Item = {
        id: Date.now(), // temporary ID
        text: newText,
        created_at: new Date().toISOString(),
      }
      
      queryClient.setQueryData<Item[]>(['items'], (old) => 
        old ? [optimisticItem, ...old] : [optimisticItem]
      )

      return { previousItems }
    },
    onError: (err, newText, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousItems) {
        queryClient.setQueryData(['items'], context.previousItems)
      }
      setError(err instanceof Error ? err.message : 'Failed to add item')
    },
    onSuccess: (data, newText) => {
      setText('')
      setError(null)
      // Refetch to get the real data from server
      queryClient.invalidateQueries({ queryKey: ['items'] })
      onAdded()
    },
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = text.trim()
    if (trimmed.length < 1) {
      setError('Please enter some text')
      return
    }
    if (trimmed.length > 200) {
      setError('Text must be less than 200 characters')
      return
    }
    setError(null)
    mutation.mutate(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (error) setError(null) // Clear error when user types
          }}
          placeholder="Describe your item"
          minLength={1}
          maxLength={200}
          style={{ 
            flex: 1, 
            padding: '0.5rem',
            border: error ? '2px solid #ff6b6b' : '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
        <button 
          type="submit" 
          disabled={mutation.isPending || text.trim().length < 1 || text.trim().length > 200}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: mutation.isPending ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: mutation.isPending ? 'not-allowed' : 'pointer'
          }}
        >
          {mutation.isPending ? 'Adding…' : 'Add'}
        </button>
      </div>
      {error && (
        <div style={{ 
          color: '#ff6b6b', 
          fontSize: '0.875rem',
          marginTop: '4px'
        }}>
          {error}
        </div>
      )}
      <div style={{ 
        fontSize: '0.75rem', 
        color: '#666',
        textAlign: 'right'
      }}>
        {text.length}/200 characters
      </div>
    </form>
  )
}


