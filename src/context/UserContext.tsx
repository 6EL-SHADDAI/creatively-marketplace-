'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { UserRole } from '@/types'  // single source of truth

interface UserContextType {
  role: UserRole
  setRole: (r: UserRole) => void
  isCreative: boolean
  isBrand: boolean
  userName: string
  userInitials: string
  userLocation: string
  userDiscipline: string
  setUserName: (n: string) => void
  setUserLocation: (l: string) => void
  setUserDiscipline: (d: string) => void
}

const UserContext = createContext<UserContextType>({
  role: 'creative', setRole: () => {},
  isCreative: true, isBrand: false,
  userName: 'Lerato Abrams', userInitials: 'LA',
  userLocation: 'Johannesburg', userDiscipline: 'Model',
  setUserName: () => {}, setUserLocation: () => {}, setUserDiscipline: () => {},
})

export function UserProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState]           = useState<UserRole>('creative')
  const [userName, setUserNameState]   = useState('Lerato Abrams')
  const [userLocation, setUserLocState] = useState('Johannesburg')
  const [userDiscipline, setDiscState] = useState('Model')

  // Hydrate from localStorage once on client — avoids SSR mismatch
  useEffect(() => {
    try {
      const r = localStorage.getItem('creatively_role') as UserRole
      if (r === 'creative' || r === 'brand') setRoleState(r)
      const n = localStorage.getItem('creatively_user_name')
      if (n) setUserNameState(n)
      const l = localStorage.getItem('creatively_user_location')
      if (l) setUserLocState(l)
      const d = localStorage.getItem('creatively_discipline')
      if (d) setDiscState(d)
    } catch {}
  }, [])

  const setRole = (r: UserRole) => {
    setRoleState(r)
    try { localStorage.setItem('creatively_role', r) } catch {}
  }
  const setUserName = (n: string) => {
    setUserNameState(n)
    try { localStorage.setItem('creatively_user_name', n) } catch {}
  }
  const setUserLocation = (l: string) => {
    setUserLocState(l)
    try { localStorage.setItem('creatively_user_location', l) } catch {}
  }
  const setUserDiscipline = (d: string) => {
    setDiscState(d)
    try { localStorage.setItem('creatively_discipline', d) } catch {}
  }

  const initials = userName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <UserContext.Provider value={{
      role, setRole,
      isCreative: role === 'creative',
      isBrand:    role === 'brand',
      userName, userInitials: initials, userLocation, userDiscipline,
      setUserName, setUserLocation, setUserDiscipline,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
