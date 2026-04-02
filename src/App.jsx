
import image from './assets/hero.png'
import reacticon from './assets/react.svg'
import viteicon from './assets/vite.svg'
export default function App() {
  return (
    <div className="bg-[url('./assets/hero.png')]   flex justify-center items-center bg-black bg-cover h-screen w-full  ">
      <div className="bg-gray-950 h-120 w-100 border border-t-gray-600 rounded-2xl p-5 ">
        <div className="flex justify-center ">
          <img src={image} alt="Hero" width={50} height={50} />
        </div>
        <div className="flex justify-center text-white text-lg font-bold ">
          <h3>Welcome to back</h3>
        </div>
        <div className="flex justify-center text-gray-400 ">
          <h3 className="text-xs" >Dont't have an account? <strong className='text-white' >Sign up?</strong> </h3>
        </div>

        <div className=" relative text-gray-400 mt-7 ">
          <span className='absolute inset-y-0 left-0 flex items-center pl-3   text-gray-50'  >
            <img src={viteicon} alt="Enveloppe" width={20} height={20} />
          </span>
          <div className="h-10 flex  justify-center items-center rounded-lg w-full border-gray-400 border  border-rounded-lg">
            <input type="text" className='w-full ml-10 bg-transparent   outline-none ' placeholder='Entrez votre adresse email' />
          </div>
        </div>

        <div className=" relative text-gray-400 mt-7 ">
          <span className='absolute inset-y-0 left-0 flex items-center pl-3   text-gray-50'  >
            <img src={reacticon} alt="Enveloppe" width={20} height={20} />
          </span>
          <div className="h-10 flex  justify-center items-center rounded-lg w-full border-gray-400 border  border-rounded-lg">
            <input type="password" className='w-full ml-10 bg-transparent  outline-none ' placeholder='Entrez votre mot de passe' />
          </div>
        </div>

        <div className="mt-7 flex w-full h-10 rounded-lg text-lg cursor-pointer hover:bg-blue-700  bg-blue-600 text-white justify-center items-center">
          <span>Login</span>
        </div>

        <div className="flex items-center my-6">
          <div className=" grow border-t border-gray-300 "></div>
          <span className='text-sm text-white mx-2 mb-2' >or</span>
          <div className=" grow border-t border-gray-300 "></div>
        </div>

        <div className="justify-center">
          <div className=" grid grid-cols-2  gap-4 mt-5 ">
            <div className="h-7 w-full bg-gray-800 border border-gray-600 flex justify-center rounded-md ">
              <img src={viteicon} alt="Vite" width={25} height={25} />
            </div>
            <div className="h-7 w-full bg-gray-800 border border-gray-600 flex justify-center rounded-md ">
              <img src={viteicon} alt="Vite" width={25} height={25} />
            </div>

          </div>
        </div>

      </div>
    </div >
  )
}