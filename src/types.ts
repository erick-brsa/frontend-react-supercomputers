export interface Supercomputer {
  id?: number
  name: string
  country: string
  cores: number
  ram: number
  storage: number
  teraflops: number
  operating_system: string
}

export type SupercomputerPayload = Omit<Supercomputer, 'id'>

