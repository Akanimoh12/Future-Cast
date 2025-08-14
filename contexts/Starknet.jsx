import { createContext, useContext } from 'react'
import { Provider } from 'starknet'

const StarknetContext = createContext()

export function StarknetProvider({ children }) {
  const provider = new Provider({
    sequencer: {
      network: 'https://starknet-sepolia.public.blastapi.io'
    }
  })

  return (
    <StarknetContext.Provider value={{ provider }}>
      {children}
    </StarknetContext.Provider>
  )
}

export function useStarknet() {
  return useContext(StarknetContext)
}