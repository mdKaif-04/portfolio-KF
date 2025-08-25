import React from 'react'
import theme_pattern from "../assets/theme_pattern.svg";
import { FaGithub } from "react-icons/fa";
import { IoIosBulb } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";


const MyWork = () => {
   
  return (
    <div id='projects' className='flex flex-col  items-center  justify-center h-[100vh] max-w-[100vw]'>
        <div className=' relative'>
            <h1 className='text-[60px]'>My Latest Work</h1>
            <img src={theme_pattern} alt="" className='absolute w-40 bottom-1.5 right-[-22px]  z-[-1]'/>
        </div>
        <div className='grid grid-cols-3 gap-5 mt-10 mb-10  px-15  '>
        <div  className=' projectIMG rounded-xl relative inline-block'>
            <img src="https://www.moveoapps.com/blog/wp-content/uploads/2020/07/web-application-development-process.png" alt="" className='h-60 w-full rounded-xl'/>
            <div  className='btns '>
                <button  className='flex gap-1 '><FaGithub size={19}/>GitHub</button>
                <button  className='flex gap-1'><IoIosBulb size={19}/>Live Demo</button>
            </div>
        </div>
        <div  className=' projectIMG rounded-xl relative inline-block'>
            <img src="https://www.moveoapps.com/blog/wp-content/uploads/2020/07/web-application-development-process.png" alt="" className='h-60 w-full rounded-xl'/>
            <div  className='btns '>
                <button  className='flex gap-1 '><FaGithub size={19}/>GitHub</button>
                <button  className='flex gap-1'><IoIosBulb size={19}/>Live Demo</button>
            </div>
        </div>
        <div  className=' projectIMG rounded-xl relative inline-block'>
            <img src="https://www.moveoapps.com/blog/wp-content/uploads/2020/07/web-application-development-process.png" alt="" className='h-60 w-full rounded-xl'/>
            <div  className='btns '>
                <button  className='flex gap-1 '><FaGithub size={19}/>GitHub</button>
                <button  className='flex gap-1'><IoIosBulb size={19}/>Live Demo</button>
            </div>
        </div>
        <div  className=' projectIMG rounded-xl relative inline-block'>
            <img src="https://www.moveoapps.com/blog/wp-content/uploads/2020/07/web-application-development-process.png" alt="" className='h-60 w-full rounded-xl'/>
            <div  className='btns '>
                <button  className='flex gap-1 '><FaGithub size={19}/>GitHub</button>
                <button  className='flex gap-1'><IoIosBulb size={19}/>Live Demo</button>
            </div>
        </div>
        <div  className=' projectIMG rounded-xl relative inline-block'>
            <img src="https://www.moveoapps.com/blog/wp-content/uploads/2020/07/web-application-development-process.png" alt="" className='h-60 w-full rounded-xl'/>
            <div  className='btns '>
                <button  className='flex gap-1 '><FaGithub size={19}/>GitHub</button>
                <button  className='flex gap-1'><IoIosBulb size={19}/>Live Demo</button>
            </div>
        </div>
        
       
        </div>
        <button className='border flex items-center justify-center gap-1 hover:gap-3 mb-7
         font-semibold text-xl rounded-full hover:transition-all delay-[0.3s] px-8 py-4'>
            Show more <FaArrowRightLong size={20} className='mt-1' />
        </button>
    </div>
  )
}

export default MyWork