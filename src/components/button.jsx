

export default function Button({onSubmit}){

    return (
        <div className='bg-yellow-200 flex justify-center'>
            <button 
                type="submit" 
                className='bg-violet-800 rounded-full p-4  hover:bg-violet-900 active:bg-black sm:mt-8 sm:absolute sm:right-8 sm:top-20 hover:cursor-pointer'
                onClick={onSubmit}
                >
                <img src="src/assets/images/icon-arrow.svg" alt="arrow icon" className="w-5 h-5 sm:w-8 sm:h-8"/>
            </button> 
        </div>
    )
}