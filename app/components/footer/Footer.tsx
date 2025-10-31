
const Footer = () => {
    return (
        <div className="flex items-center justify-center text-white bg-gray-700" 
        style={{ height: '50px' }}>
           © {new Date().getFullYear()} DevLink
        </div>
    )
}

export default Footer