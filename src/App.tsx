import { useRef } from 'react';

function App() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    return (
        <>
            <canvas ref={canvasRef}></canvas>
        </>
    );
}

export default App;
