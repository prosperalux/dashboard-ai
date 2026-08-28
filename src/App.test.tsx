import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, describe, it } from 'vitest'
import App from './App'

describe('Lumina Dashboard - App Component', () => {
  describe('Rendering', () => {
    it('should render the main app container', () => {
      render(<App />)
      const appContainer = screen.getByRole('main')
      expect(appContainer).toBeInTheDocument()
    })

    it('should display the Lumina brand title', () => {
      render(<App />)
      expect(screen.getByText('lumina')).toBeInTheDocument()
    })

    it('should render the sidebar navigation', () => {
      render(<App />)
      const sidebar = screen.getByLabelText('Primary navigation')
      expect(sidebar).toBeInTheDocument()
    })

    it('should render all main navigation items', () => {
      render(<App />)
      const navButtons = screen.getAllByRole('button')
      const navItems = navButtons.filter(btn => btn.closest('[class*="main-nav"]'))
      expect(navItems.length).toBeGreaterThanOrEqual(4)
    })
  })

  describe('Navigation', () => {
    it('should have Overview selected by default', () => {
      render(<App />)
      const navButtons = screen.getAllByRole('button')
      const overviewButton = navButtons.find(btn => btn.textContent?.includes('Overview') && btn.closest('[class*="main-nav"]'))
      expect(overviewButton).toHaveClass('active')
    })

    it('should switch active tab on navigation click', async () => {
      const user = userEvent.setup()
      render(<App />)

      const navButtons = screen.getAllByRole('button')
      const aiInsightsButton = navButtons.find(btn => btn.textContent?.includes('AI Insights') && btn.closest('[class*="main-nav"]'))
      
      if (aiInsightsButton) {
        await user.click(aiInsightsButton)
        expect(aiInsightsButton).toHaveClass('active')
      }
    })

    it('should update page heading when tab changes', async () => {
      const user = userEvent.setup()
      render(<App />)

      const navButtons = screen.getAllByRole('button')
      const reportsButton = navButtons.find(btn => btn.textContent?.includes('Reports') && btn.closest('[class*="main-nav"]'))
      
      if (reportsButton) {
        await user.click(reportsButton)
        expect(screen.getByRole('heading', { level: 1, name: 'Reports' })).toBeInTheDocument()
      }
    })
  })

  describe('Metrics Display', () => {
    it('should render metric card labels', () => {
      render(<App />)
      expect(screen.getByText('Total requests')).toBeInTheDocument()
      expect(screen.getByText('Avg. response time')).toBeInTheDocument()
      expect(screen.getByText('Success rate')).toBeInTheDocument()
      expect(screen.getByText('Est. monthly cost')).toBeInTheDocument()
    })

    it('should display metric values', () => {
      render(<App />)
      expect(screen.getByText('2.84M')).toBeInTheDocument()
      expect(screen.getByText('1.24s')).toBeInTheDocument()
      expect(screen.getByText('98.7%')).toBeInTheDocument()
      expect(screen.getByText('$4,280')).toBeInTheDocument()
    })

    it('should show metric change indicators', () => {
      render(<App />)
      const changeElements = screen.getAllByText(/[\+\-]\d+\.\d+%/)
      expect(changeElements.length).toBeGreaterThanOrEqual(4)
    })

    it('should render metric icons with appropriate tones', () => {
      render(<App />)
      const metricCards = document.querySelectorAll('[class*="metric-card"]')
      expect(metricCards.length).toBeGreaterThanOrEqual(4)
      
      const iconTones = Array.from(metricCards).map(card => 
        card.querySelector('[class*="metric-icon"]')?.className
      ).filter(Boolean)
      expect(iconTones.length).toBeGreaterThanOrEqual(4)
    })
  })

  describe('Chart and Usage Panel', () => {
    it('should render the request volume chart', () => {
      render(<App />)
      const chartImg = screen.getByRole('img', { name: /Request volume/ })
      expect(chartImg).toBeInTheDocument()
    })

    it('should display chart summary stats', () => {
      render(<App />)
      expect(screen.getByText('284,390')).toBeInTheDocument()
    })

    it('should show date range selector', () => {
      render(<App />)
      const selects = screen.getAllByDisplayValue('Last 30 days')
      expect(selects.length).toBeGreaterThan(0)
    })

    it('should update chart range on select change', async () => {
      const user = userEvent.setup()
      render(<App />)

      const selectElement = screen.getByDisplayValue('Last 30 days') as HTMLSelectElement
      await user.selectOptions(selectElement, 'Last 7 days')
      
      expect(selectElement.value).toBe('Last 7 days')
    })
  })

  describe('Model Performance Section', () => {
    it('should display model performance grid', () => {
      render(<App />)
      expect(screen.getByText('Model performance')).toBeInTheDocument()
    })

    it('should render model names', () => {
      render(<App />)
      expect(screen.getByText('GPT-4o')).toBeInTheDocument()
      expect(screen.getByText('Claude 3.5 Sonnet')).toBeInTheDocument()
      expect(screen.getByText('Gemini 1.5 Pro')).toBeInTheDocument()
    })

    it('should display model accuracy scores', () => {
      render(<App />)
      expect(screen.getByText('92.4%')).toBeInTheDocument()
      expect(screen.getByText('94.1%')).toBeInTheDocument()
      expect(screen.getByText('89.8%')).toBeInTheDocument()
    })

    it('should show model usage percentages', () => {
      render(<App />)
      const usageElements = screen.getAllByText(/%.*usage/)
      expect(usageElements.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('Activity Feed', () => {
    it('should render activity panel', () => {
      render(<App />)
      expect(screen.getByText('Recent activity')).toBeInTheDocument()
    })

    it('should display activity items', () => {
      render(<App />)
      const activityRows = document.querySelectorAll('[class*="activity-row"]')
      expect(activityRows.length).toBeGreaterThanOrEqual(3)
    })

    it('should show activity titles', () => {
      render(<App />)
      expect(screen.getByText('Weekly report generated')).toBeInTheDocument()
      expect(screen.getByText('Model evaluation completed')).toBeInTheDocument()
      expect(screen.getByText('Spend alert resolved')).toBeInTheDocument()
    })

    it('should display activity details', () => {
      render(<App />)
      expect(screen.getByText('Executive summary is ready to review')).toBeInTheDocument()
      expect(screen.getByText('Qwen 2.5 72B scored 94.2% accuracy')).toBeInTheDocument()
    })

    it('should show activity timestamps', () => {
      render(<App />)
      expect(screen.getByText('12 min ago')).toBeInTheDocument()
      expect(screen.getByText('38 min ago')).toBeInTheDocument()
      expect(screen.getByText('2 hours ago')).toBeInTheDocument()
    })
  })

  describe('Header and Top Actions', () => {
    it('should display welcome message', () => {
      render(<App />)
      expect(screen.getByText(/Good morning, Jordan/)).toBeInTheDocument()
    })

    it('should show refresh data button', () => {
      render(<App />)
      const buttons = screen.getAllByRole('button')
      const refreshButton = buttons.find(btn => btn.textContent?.includes('Refresh'))
      expect(refreshButton).toBeInTheDocument()
    })

    it('should update refresh button text when clicked', async () => {
      const user = userEvent.setup()
      render(<App />)

      const buttons = screen.getAllByRole('button')
      const refreshButton = buttons.find(btn => btn.textContent?.includes('Refresh data'))
      
      if (refreshButton) {
        await user.click(refreshButton)
        expect(refreshButton.textContent).toContain('Updated')
      }
    })

    it('should display icon buttons for search and notifications', () => {
      render(<App />)
      const searchButton = screen.getByLabelText('Search')
      const notificationsButton = screen.getByLabelText('Notifications')
      
      expect(searchButton).toBeInTheDocument()
      expect(notificationsButton).toBeInTheDocument()
    })
  })

  describe('Integration Tests', () => {
    it('should handle multiple navigation clicks in sequence', async () => {
      const user = userEvent.setup()
      render(<App />)

      const navButtons = screen.getAllByRole('button')
      const aiInsightsBtn = navButtons.find(btn => btn.textContent?.includes('AI Insights') && btn.closest('[class*="main-nav"]'))
      const reportsBtn = navButtons.find(btn => btn.textContent?.includes('Reports') && btn.closest('[class*="main-nav"]'))

      if (aiInsightsBtn) {
        await user.click(aiInsightsBtn)
        expect(aiInsightsBtn).toHaveClass('active')
      }

      if (reportsBtn) {
        await user.click(reportsBtn)
        expect(reportsBtn).toHaveClass('active')
      }
    })

    it('should maintain header consistency across navigation', async () => {
      const user = userEvent.setup()
      render(<App />)

      const navButtons = screen.getAllByRole('button')
      const dataSourcesBtn = navButtons.find(btn => btn.textContent?.includes('Data sources') && btn.closest('[class*="main-nav"]'))

      if (dataSourcesBtn) {
        await user.click(dataSourcesBtn)
        expect(screen.getByRole('heading', { level: 1, name: 'Data sources' })).toBeInTheDocument()
        expect(screen.getByText(/Workspace \//)).toBeInTheDocument()
      }
    })

    it('should render all major sections', () => {
      render(<App />)
      
      expect(screen.getByLabelText('Key metrics')).toBeInTheDocument()
      expect(screen.getByLabelText('Primary navigation')).toBeInTheDocument()
      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByText('Recent activity')).toBeInTheDocument()
    })

    it('should be accessible with proper ARIA labels', () => {
      render(<App />)
      
      expect(screen.getByLabelText('Primary navigation')).toBeInTheDocument()
      expect(screen.getByLabelText('Key metrics')).toBeInTheDocument()
      expect(screen.getByLabelText('Search')).toBeInTheDocument()
      expect(screen.getByLabelText('Notifications')).toBeInTheDocument()
    })

    it('should display all key UI components', () => {
      render(<App />)
      
      // Sidebar components
      expect(screen.getByText('lumina')).toBeInTheDocument()
      expect(screen.getByText('Help center')).toBeInTheDocument()
      expect(screen.getByText('Jordan Davis')).toBeInTheDocument()

      // Main content
      expect(screen.getByText(/Good morning/)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Create report/ })).toBeInTheDocument()

      // Data sections
      expect(screen.getByText('Request volume')).toBeInTheDocument()
      expect(screen.getByText('Model performance')).toBeInTheDocument()
      expect(screen.getByText('Recent activity')).toBeInTheDocument()
    })
  })
})
