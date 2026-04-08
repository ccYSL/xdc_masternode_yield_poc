import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownPopover,
  DropdownTrigger,
} from '@heroui/react'
import { createFileRoute } from '@tanstack/react-router'
import { RiErrorWarningLine } from 'react-icons/ri'
import { useConnect, useConnectors } from 'wagmi'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const { connect } = useConnect()
  const connectors = useConnectors()
  return (
    <main className="page-wrap px-4 py-12 flex flex-col items-center">
      <div className="text-orange-300 font-bold flex items-center gap-1 self-center mb-2">
        <RiErrorWarningLine size={20} />
        <span>
          POC for{' '}
          <a
            className="underline hover:cursor-pointer"
            target="__blank"
            href="https://drive.google.com/file/d/1sxKrVtRNgRBp12wGxnO7bD_yZSO4ekvS/view?pli=1"
          >
            this proposal
          </a>
          . Not an official XDC project.
        </span>
      </div>
      <h1 className="text-5xl text-center mb-2 font-medium">
        8% yield on XDC. No selling required.
      </h1>
      <h2 className="text-base text-white/80 w-1/2 self-center text-center">
        Deposit your crypto as collateral, borrow XDC, and put it to work in a
        masternode — earning yield without selling a single token from your
        existing portfolio.
      </h2>
      <Dropdown>
        <Button className="mt-5">Connect Wallet</Button>
        <DropdownPopover>
          <DropdownMenu>
          {connectors.map((connector) => (
        <DropdownItem key={connector.uid} onClick={() => connect({ connector })}>
          <img src={connector.icon} className='size-7 rounded-sm' />
          {connector.name}
        </DropdownItem>
      ))}
          </DropdownMenu>
        </DropdownPopover>
      </Dropdown>
    </main>
  )
}
