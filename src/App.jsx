import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BasicTab from './component/BasicTab'
import Carousel from './component/Carousel'
import Button from '@mui/material/Button';
import ControlledCarousel from './component/Carousel_'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ backgroundColor: 'black', color: 'white' }}>
      <BasicTab />
      <img src="/wedgijwr%208.png" alt="image" width="100%" />
      <div style={{ display: 'flex', backgroundColor: 'black', opacity: 0.5 }}>
        <div style={{ display: 'flex' }}>
          <img src="/image 83.png" alt="image" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <p>勝利女神妮姬</p>
            <p>GODDESS OF VICTORY: NIKKE</p>
            <Button variant="contained" size="small">
              網頁遊戲
            </Button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <span>
            第3人稱射擊手遊。集中了《天命之子》所有Live2D ver 3.3和2.5D PAPER FOLDING技術來實現生動的戰鬥動作。故事背景講述在被外星人淘汰的地球，代替人類上戰場的戰鬥少女的故事。
          </span>
          <Button variant="contained" size="large" style={{ backgroundColor: 'red', color: 'white' }}>
            開始遊戲
          </Button>
        </div>
      </div>
      {/* <Carousel /> */}
      <ControlledCarousel />
    </div>
  )
}

export default App
