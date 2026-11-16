import React, { ReactNode } from 'react'
import { RecoilRoot } from 'recoil'

const RootWrapper = ({ children }: { children: ReactNode }) => {
  return <RecoilRoot>{children}</RecoilRoot>
}
export default RootWrapper
