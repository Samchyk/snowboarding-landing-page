export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Basic validation
    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Összes mező kitöltése szükséges' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: 'Érvényes email cím szükséges' },
        { status: 400 }
      )
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Notify admin
    // For now, we'll just return success
    
    console.log('Új üzenet érkezett:', { name, email, subject, message })

    return Response.json({
      success: true,
      message: 'Üzenet sikeresen elküldve!'
    })
  } catch (error) {
    console.error('Hiba az üzenet feldolgozása közben:', error)
    return Response.json(
      { error: 'Hiba az üzenet feldolgozása közben' },
      { status: 500 }
    )
  }
}
