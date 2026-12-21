
import React, { useEffect, useRef } from 'react'
import './PortfolioChatbot.css'

export default function PortfolioChatbot() {
  const messengerRef = useRef(null)

  useEffect(() => {
    const messenger = messengerRef.current

    const scriptUrl =
      'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'

    // Customize the entire chatbot button
    const customizeChatbot = () => {
      const shadowRoot = messenger?.shadowRoot

      if (!shadowRoot) return false

      const widgetIcon =
        shadowRoot.querySelector('#widgetIcon')

      if (!widgetIcon) return false

      if (!shadowRoot.querySelector('#hma-custom-style')) {
        const style = document.createElement('style')

        style.id = 'hma-custom-style'

        style.textContent = `
          #widgetIcon {
            width: 72px !important;
            height: 72px !important;

            padding: 0 !important;
            margin: 0 !important;

            border: none !important;
            border-radius: 50% !important;

            background-color: #87CEFA !important;

            background-image:
              url('/chatbot-logo.png?v=10') !important;

            background-size: cover !important;
            background-position: center !important;
            background-repeat: no-repeat !important;

            overflow: hidden !important;

            box-shadow: none !important;
            filter: none !important;

            cursor: pointer !important;

            transition: transform 0.25s ease !important;
          }

          #widgetIcon img {
            opacity: 0 !important;
          }

          #widgetIcon:hover {
            transform: scale(1.05) !important;
            box-shadow: none !important;
            filter: none !important;
          }

          #widgetIcon:active {
            transform: scale(0.98) !important;
            box-shadow: none !important;
          }

          #widgetIcon:focus-visible {
            outline: 2px solid #3182CE !important;
            outline-offset: 3px !important;
          }

          @media (max-width: 480px) {
            #widgetIcon {
              width: 60px !important;
              height: 60px !important;
            }
          }
        `

        shadowRoot.appendChild(style)
      }

      return true
    }

    const handleLoaded = () => {
      console.log('Portfolio Assistant is ready')
      customizeChatbot()
    }

    const handleError = (event) => {
      console.error('Dialogflow Error:', event.detail)
    }

    window.addEventListener(
      'df-messenger-loaded',
      handleLoaded
    )

    messenger?.addEventListener(
      'df-messenger-loaded',
      handleLoaded
    )

    messenger?.addEventListener(
      'df-messenger-error',
      handleError
    )

    // Automatically load Dialogflow
    if (
      !customElements.get('df-messenger') &&
      !document.querySelector(`script[src="${scriptUrl}"]`)
    ) {
      const script = document.createElement('script')

      script.src = scriptUrl
      script.async = true

      script.onload = () => {
        console.log('Dialogflow script loaded')
        customizeChatbot()
      }

      script.onerror = () => {
        console.error('Unable to load Dialogflow script')
      }

      document.head.appendChild(script)
    }

    // Wait until Dialogflow creates its internal button
    let attempts = 0

    const timer = setInterval(() => {
      attempts += 1

      if (customizeChatbot() || attempts >= 100) {
        clearInterval(timer)
      }
    }, 200)

    return () => {
      clearInterval(timer)

      window.removeEventListener(
        'df-messenger-loaded',
        handleLoaded
      )

      messenger?.removeEventListener(
        'df-messenger-loaded',
        handleLoaded
      )

      messenger?.removeEventListener(
        'df-messenger-error',
        handleError
      )
    }
  }, [])

  return (
    <df-messenger
      ref={messengerRef}
      intent="WELCOME"
      chat-title="Hein May | Portfolio Assistant"
      agent-id="a284b6b6-18a4-473b-827d-d20af15670a7"
      language-code="en"
      chat-icon="/chatbot-logo.png?v=10"
    ></df-messenger>
  )
}
