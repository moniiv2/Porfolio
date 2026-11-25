function SnakeGame() {
  return (
    <>
      <div>
        <canvas
          width={500}
          height={500}
          className='border-3 border-indigo-500'
        ></canvas>
        <div>score: 0</div>
        <button>Reset</button>
      </div>
    </>
  );
}

export default SnakeGame;
