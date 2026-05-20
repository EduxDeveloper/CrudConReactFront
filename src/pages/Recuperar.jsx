import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'


const Recuperar = () =>{

  const navigate = useNavigate()

    return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8 flex items-center justify-center  bg-gradient-to-r from-slate-800 to-sky-400">
      <div className="mx-auto flex w-100 max-w-6xl flex-col gap-8 rounded-4xl bg-white p-6 shadow-xl shadow-slate-200/50 md:p-10 md:flex-row md:items-center">
        <div className="w-full">
          <div className="max-w-xl">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Recuperar Contraseña</h1>
          </div>

          <form className="mt-8 space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                placeholder="usuario@dominio.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white"
                
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
                    to="/" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-2xl bg-[#10B7FF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
                  <Link
                    to="/" className=""
                  >
                    Validar Codigo
                  </Link>
              
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Recuperar;

