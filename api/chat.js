
import dialogflow from '@google-cloud/dialogflow'
import { randomUUID } from 'node:crypto'

const sessionClient = new dialogflow.SessionsClient()

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const question = body?.question?.trim?.()

  if (
    typeof question !== 'string' ||
    !question ||
    question.length > 500
  ) {
    return Response.json(
      { error: 'Please enter a question of up to 500 characters.' },
      { status: 400 }
    )
  }

  try {
    const projectId = process.env.GOOGLE_CLOUD_PROJECT
    const sessionId = randomUUID()

    const sessionPath = sessionClient.projectAgentSessionPath(
      projectId,
      sessionId
    )

    const [response] = await sessionClient.detectIntent({
      session: sessionPath,
      queryInput: {
        text: {
          text: question,
          languageCode: 'en',
        },
      },
    })

    return Response.json({
      answer:
        response.queryResult?.fulfillmentText ||
        'Please email Hein May directly for more information.',
    })

  } catch (error) {
    console.error('Dialogflow API error', {
      message: error.message,
      code: error.code,
    })

    return Response.json(
      {
        error: 'The assistant is unavailable. You can email Hein May directly.',
      },
      { status: 502 }
    )
  }
}
