'use client'

import { useState, useEffect } from 'react'
import { useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/lib/config'
import { NYIGBA_NAMES_ABI } from '@/lib/abis'
import { toast } from 'react-hot-toast'

export function useNyigbaNames() {
  const [isLoading, setIsLoading] = useState(false)

  // Check if a name is available
  const useNameAvailability = (label: string) => {
    return useContractRead({
      address: CONTRACT_ADDRESSES.nyigbaNames,
      abi: NYIGBA_NAMES_ABI,
      functionName: 'available',
      args: [label],
      enabled: Boolean(label && label.length > 0),
    })
  }

  // Claim a name
  const { data: claimData, write: claimName, isLoading: isClaimLoading } = useContractWrite({
    address: CONTRACT_ADDRESSES.nyigbaNames,
    abi: NYIGBA_NAMES_ABI,
    functionName: 'claim',
    onSuccess() {
      toast.success('Name claimed successfully!')
    },
    onError(error) {
      console.error('Error claiming name:', error)
      toast.error('Failed to claim name')
    }
  })

  const { isLoading: isClaimWaiting } = useWaitForTransaction({
    hash: claimData?.hash,
  })

  // Set text record
  const { write: setText, isLoading: isSetTextLoading } = useContractWrite({
    address: CONTRACT_ADDRESSES.nyigbaNames,
    abi: NYIGBA_NAMES_ABI,
    functionName: 'setText',
    onSuccess() {
      toast.success('Profile updated successfully!')
    },
    onError(error) {
      console.error('Error setting text:', error)
      toast.error('Failed to update profile')
    }
  })

  // Get text record
  const useTextRecord = (node: string, key: string) => {
    return useContractRead({
      address: CONTRACT_ADDRESSES.nyigbaNames,
      abi: NYIGBA_NAMES_ABI,
      functionName: 'text',
      args: [node as `0x${string}`, key],
      enabled: Boolean(node && key),
    })
  }

  // Get address for a name
  const useNameAddress = (node: string) => {
    return useContractRead({
      address: CONTRACT_ADDRESSES.nyigbaNames,
      abi: NYIGBA_NAMES_ABI,
      functionName: 'addr',
      args: [node as `0x${string}`],
      enabled: Boolean(node),
    })
  }

  return {
    useNameAvailability,
    claimName,
    isClaimLoading: isClaimLoading || isClaimWaiting,
    setText,
    isSetTextLoading,
    useTextRecord,
    useNameAddress,
  }
}
