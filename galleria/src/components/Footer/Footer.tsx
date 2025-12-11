import { Navigate, useNavigate, useParams } from "react-router-dom"
import data from '../../data/data.json';

const Footer = () => {
    const { name } = useParams();
    const navigate = useNavigate();

    const currentArtwork = data.find(item => item.name === name);

    if (!currentArtwork) {
        return <Navigate to={"/404"} />
    }

    const progressPercentage = currentArtwork
        ? ((currentArtwork.id) / data.length) * 100
        : 6.6;

    const GoToNext = () => {
        const nextId = currentArtwork.id + 1;
        const nextArtwork = data.find(item => item.id === nextId);

        if (nextArtwork) {
            navigate(`/details/${encodeURIComponent(nextArtwork.name)}`);
        }
    }

    const GoBack = () => {
        const previousId = currentArtwork.id - 1;
        const previousArtwork = data.find(item => item.id === previousId);

        if (previousArtwork) {
            navigate(`/details/${encodeURIComponent(previousArtwork.name)}`);
        }
    }

    return (
        <footer className="relative bottom-0 w-[95%] max-w-[1360px] mx-auto py-6 max-sm:py-4">
            <div className="absolute top-0 right-0 left-0 h-px bg-[rgba(229,229,229,1)]">
                <div className="absolute top-0 left-0 h-px bg-linear-to-r from-black to-gray-800 transition-all duration-500 ease-out shadow-sm" style={{ 'width': `${progressPercentage}%` }}></div>
            </div>

            <div className="w-full flex items-center justify-between">
                <div>
                    <p className="text-[18px] font-bold leading-[125%] tracking-0 max-sm:text-[14px]">{currentArtwork.name}</p>
                    <p className="text-[rgba(0,0,0,0.75)] text-[13px] leading-[125%] tracking-0 mt-2 max-sm:text-[10px]">{currentArtwork.artist.name}</p>
                </div>

                <div className="flex gap-10 max-sm:gap-4">
                    <button
                        disabled={currentArtwork.id - 1 <= 0}
                        className="disabled:opacity-30 cursor-pointer"
                        onClick={GoBack}>
                        <img className="max-sm:w-4" src="/assets/shared/icon-back-button.svg" alt="" />
                    </button>
                    <div className="text-center text-sm font-medium">
                        <span className="font-bold">{currentArtwork.id}</span>
                        <span className="text-gray-400"> / {data.length}</span>
                    </div>
                    <button
                        disabled={currentArtwork.id >= data.length}
                        className="disabled:opacity-30 cursor-pointer"
                        onClick={GoToNext}>
                        <img className="max-sm:w-4" src="/assets/shared/icon-next-button.svg" alt="" />
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer