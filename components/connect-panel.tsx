"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, Copy, Mail, Terminal, X } from "lucide-react"
import { useLanguage } from "./language-provider"

const discordUsername = "papigegamerantiguo"
const email = "pablopme50@gmail.com"

export function ConnectPanel() {
  const { language } = useLanguage()
  const es = language === "es"
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const username = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [feedback, setFeedback] = useState<"copied" | "select" | null>(null)

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(discordUsername)
      setFeedback("copied")
    } catch {
      setFeedback("select")
      username.current?.focus()
      username.current?.select()
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className="connect-launcher" aria-haspopup="dialog"
        aria-controls="connect-panel" aria-expanded={open} onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}>
        <Terminal size={16} aria-hidden="true" />
        {es ? "Conectar" : "Connect"}
      </button>
      <dialog ref={dialog} id="connect-panel" className="connect-panel" aria-labelledby="connect-panel-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onClose={() => {
          setOpen(false)
          setFeedback(null)
          trigger.current?.focus({ preventScroll: true })
        }}>
        <div className="connect-panel-body">
          <header className="connect-panel-header">
            <span><Terminal size={15} aria-hidden="true" /> ~/connect</span>
            <button type="button" aria-label={es ? "Cerrar" : "Close"} onClick={() => dialog.current?.close()} autoFocus>
              <X size={19} aria-hidden="true" />
            </button>
          </header>
          <div className="connect-panel-content">
            <h2 id="connect-panel-title">{es ? "¿Qué quieres hacer?" : "What would you like to do?"}</h2>
            <p>{es ? "Contacto y accesos rápidos, sin chat automático." : "Contact and shortcuts, no automated chat."}</p>
            <nav className="connect-actions" aria-label={es ? "Accesos rápidos" : "Shortcuts"}>
              <a href={"mailto:" + email + "?subject=" + encodeURIComponent(es ? "Colaboración · PapiGECode" : "Collaboration · PapiGECode")}>
                <Mail size={17} aria-hidden="true" /><span>{es ? "Quiero colaborar" : "Let’s collaborate"}<small>{email}</small></span><ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <div className="connect-discord">
                <label htmlFor="connect-discord-user">Discord</label>
                <input ref={username} id="connect-discord-user" readOnly value={discordUsername} />
                <button type="button" onClick={copyDiscord} aria-label={es ? "Copiar usuario de Discord" : "Copy Discord username"}>
                  <Copy size={16} aria-hidden="true" />
                </button>
              </div>
              <a href="https://www.kicord.es/es" target="_blank" rel="noreferrer">
                <ArrowUpRight size={17} aria-hidden="true" /><span>{es ? "Conocer KiCord" : "Explore KiCord"}<small>{es ? "Cliente de Discord · Web oficial" : "Discord client · Official site"}</small></span>
              </a>
              <a href="/workbench" onClick={() => dialog.current?.close()}>
                <Terminal size={17} aria-hidden="true" /><span>Workbench<small>{es ? "Actividad reciente de mis proyectos" : "Recent activity from my projects"}</small></span><ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </nav>
            <p className="connect-feedback" role="status">{feedback === "copied" ? (es ? "Usuario copiado." : "Username copied.") : feedback === "select" ? (es ? "Usuario seleccionado para copiar." : "Username selected for copying.") : ""}</p>
          </div>
        </div>
      </dialog>
    </>
  )
}
