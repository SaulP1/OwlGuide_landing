import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
  })

  it('renders the voice button with accessible label', () => {
    render(<Hero />)
    const voiceButton = screen.getByRole('button', {
      name: /try voice interaction/i,
    })
    expect(voiceButton).toBeInTheDocument()
  })

  it('toggles aria-pressed state when voice button is clicked', async () => {
    const user = userEvent.setup()
    render(<Hero />)
    const voiceButton = screen.getByRole('button', {
      name: /try voice interaction/i,
    })

    expect(voiceButton).toHaveAttribute('aria-pressed', 'false')
    
    await user.click(voiceButton)
    expect(voiceButton).toHaveAttribute('aria-pressed', 'true')
    
    await user.click(voiceButton)
    expect(voiceButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('renders the main CTA button', () => {
    render(<Hero />)
    const ctaButton = screen.getByRole('link', {
      name: /get started with owlguide/i,
    })
    expect(ctaButton).toBeInTheDocument()
  })
})
