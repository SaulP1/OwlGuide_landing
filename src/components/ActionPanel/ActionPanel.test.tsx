import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ActionPanel from './ActionPanel'

describe('ActionPanel', () => {
  it('renders the heading', () => {
    render(<ActionPanel />)
    const heading = screen.getByRole('heading', { name: /get started/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders all three action buttons', () => {
    render(<ActionPanel />)
    const formHelp = screen.getByRole('link', {
      name: /call for help with filling out a form/i,
    })
    const courseAdvising = screen.getByRole('link', {
      name: /get personalized advising for courses/i,
    })
    const classRegistration = screen.getByRole('link', {
      name: /get help on where to register for classes/i,
    })

    expect(formHelp).toBeInTheDocument()
    expect(courseAdvising).toBeInTheDocument()
    expect(classRegistration).toBeInTheDocument()
  })

  it('has accessible descriptions for each action', () => {
    render(<ActionPanel />)
    const formHelp = screen.getByRole('link', {
      name: /call for help with filling out a form/i,
    })
    const descriptionId = formHelp.getAttribute('aria-describedby')
    expect(descriptionId).toBeTruthy()
    
    if (descriptionId) {
      const description = document.getElementById(descriptionId)
      expect(description).toBeInTheDocument()
      expect(description).toHaveTextContent(/guidance/i)
    }
  })

  it('has proper href attributes on action buttons', () => {
    render(<ActionPanel />)
    const buttons = screen.getAllByRole('link')
    buttons.forEach((button) => {
      expect(button).toHaveAttribute('href', '#')
    })
  })
})
