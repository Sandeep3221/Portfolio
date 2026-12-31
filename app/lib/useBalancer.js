'use client'

import { useSyncExternalStore } from 'react'
import { balancer } from './clock'

const startTopology = balancer.getTopology()
const startStats = balancer.getStats()

export const useTopology = () =>
  useSyncExternalStore(balancer.subscribeTopology, balancer.getTopology, () => startTopology)

export const useStats = () =>
  useSyncExternalStore(balancer.subscribeStats, balancer.getStats, () => startStats)
