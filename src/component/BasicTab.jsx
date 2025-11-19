import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', backgroundColor: 'black', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab style={{ color: 'white' }} label="最新上架" {...a11yProps(0)} />
            <Tab style={{ color: 'white' }} label="人氣排行" {...a11yProps(1)} />
            <Tab style={{ color: 'white' }} label="熱門活動" {...a11yProps(2)} />
            <Tab style={{ color: 'white' }} label="重要公告" {...a11yProps(3)} />
            <Tab style={{ color: 'white' }} label="網頁儲值" {...a11yProps(4)} />
            <Tab style={{ color: 'white' }} label="我的遊戲" {...a11yProps(5)} />
          </Tabs>
        </Box>
        {/* <CustomTabPanel value={value} index={0}>
          最新上架
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          人氣排行
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          熱門活動
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          重要公告
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          網頁儲值
        </CustomTabPanel>
        <CustomTabPanel value={value} index={5}>
          我的遊戲
        </CustomTabPanel> */}
      </div>

      <div style={{ display: 'flex', gap: '12px',alignItems: 'center' }}>
        <SearchIcon />
        <div>登入 | 註冊</div>
        <div>•••</div>
      </div>
    </Box>
  );
}
