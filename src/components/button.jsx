

export default function Button({onSubmit}){

    return (
        <button type="submit" 
            className='bg-violet-800 rounded-full p-4 mt-8 hover:bg-violet-900 active:bg-black absolute right-8 top-20 hover:cursor-pointer'
            onClick={onSubmit}
            >
            <img src="src/assets/images/icon-arrow.svg" alt="arrow icon" className="w-8 h-8"/>
        </button>
    )
}