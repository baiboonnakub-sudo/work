// api.js
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ข้อมูลจำลองในหน่วยความจำ
let items = [
  { id: 1, name: 'ตัวอย่างที่ 1' },
  { id: 2, name: 'ตัวอย่างที่ 2' },
];

// ทดสอบว่า server ทำงาน
app.get('/', (req, res) => {
  res.json({ message: 'API ทำงานปกติ' });
});

// ดึงข้อมูลทั้งหมด
app.get('/items', (req, res) => {
  res.json(items);
});

// ดึงข้อมูลตาม id
app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'ไม่พบข้อมูล' });
  res.json(item);
});

// เพิ่มข้อมูล
app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'ต้องระบุ name' });
  const newItem = { id: items.length ? items[items.length - 1].id + 1 : 1, name };
  items.push(newItem);
  res.status(201).json(newItem);
});

// แก้ไขข้อมูล
app.put('/items/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'ไม่พบข้อมูล' });
  item.name = req.body.name ?? item.name;
  res.json(item);
});

// ลบข้อมูล
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'ไม่พบข้อมูล' });
  items.splice(index, 1);
  res.json({ message: 'ลบเรียบร้อย' });
});

app.listen(PORT, () => {
  console.log(`Server รันที่ http://localhost:${PORT}`);
});