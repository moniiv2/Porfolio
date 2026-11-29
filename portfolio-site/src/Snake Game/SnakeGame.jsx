function SnakeGame() {
  return (
    <>
      <div className='flex flex-col items-center'>
        <canvas
          width={500}
          height={500}
          className='border-3 border-[#9684a1]'
        ></canvas>
        <div className='font-mono text-5xl'>score: 0</div>
        <button className='font-mono text-3xl w-[100px] h-[50px] border-4 rounded-[15px]'>
          Reset
        </button>
      </div>
    </>
  );
}

export default SnakeGame;
