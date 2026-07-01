import orbVideo from '../assets/maraOrb.mp4'

const LandingPage = () => {
  return (
    <section
      id='home'
      className='relative overflow-hidden bg-white px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-25'
    >

      <div className='relative mx-auto flex max-w-8xl flex-col items-center text-center -mt-10 pb-10'>
        <div className='relative w-full max-w-xl'>
          <div className='relative '>
            <div className='p-4'>
              <video
                className='w-full'
                autoPlay
                loop
                muted
                playsInline
                preload='auto'
              >
                <source src={orbVideo} type='video/mp4' />
              </video>
            </div>
          </div>
        </div>

        <div className='-mt-20 z-20'>

          <h1 className=' text-5xl font-semibold tracking-[-0.04em] text-neutral-950 sm:text-6xl lg:text-7xl'>
            The Right Way to Prepare
          </h1>

          <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg'>
            Mara helps you rehearse out loud, sharpen your delivery, and prepare the
            right way before the room is watching. Get feedback on pacing, clarity,
            confidence, and flow with every run-through.
          </p>

          <div className='mt-8 flex flex-col justify-center gap-4 sm:flex-row'>
            <a
              href='#book-call'
              className='inline-flex items-center justify-center rounded-full bg-neutral-950 px-7 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-neutral-800'
            >
              Join Waitlist
            </a>
            <a
              href='#how-it-works'
              className='inline-flex items-center justify-center rounded-full border border-[#ddd1c3] bg-white/85 px-7 py-4 text-sm font-semibold text-neutral-800 transition hover:bg-white'
            >
              See How It Works
            </a>
          </div>

          <div className='mt-10 grid gap-4 text-sm text-neutral-700 sm:grid-cols-3'>
            <div className='rounded-3xl border border-white/70 bg-white/75 p-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)] backdrop-blur'>
              Improve pacing and reduce filler words.
            </div>
            <div className='rounded-3xl border border-white/70 bg-white/75 p-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)] backdrop-blur'>
              Rehearse with feedback tailored to spoken delivery.
            </div>
            <div className='rounded-3xl border border-white/70 bg-white/75 p-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)] backdrop-blur'>
              Build confidence before the real presentation starts.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingPage
