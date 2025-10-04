
const Contact = () => {
  return (
    <section id = "contact" className="min-h-screen flex items-center justify-center py-10">
<h2 className="text-3xl text-center font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Get in Touch</h2>
                <form className="space-y-6  ">
               <div className="relative"></div>
                <input type="text" id = "name" name = "name" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/10"
                placeholder = "Your name...."
                />
                 <div className="relative"></div>
                <input type="email" id = "email" name = "email" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/10"
                placeholder = "Email"
                />

<div className="relative"></div>
                <textarea  id = "message" name = "messsage" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/10"
                rows={5}
                placeholder = "Your name...."
                />
                 
                </form>
    </section>
  )
}

export default Contact

