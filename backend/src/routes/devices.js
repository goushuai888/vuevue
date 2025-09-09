const express = require('express');
const router = express.Router();
const { query } = require('../config/database');

// 获取所有设备
router.get('/', async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    let sql = 'SELECT * FROM devices WHERE 1=1';
    const params = [];

    // 状态过滤
    if (status && status !== 'all') {
      sql += ' AND status = ?';
      params.push(status);
    }

    // 搜索过滤
    if (search) {
      sql += ' AND (device_name LIKE ? OR device_id LIKE ? OR ip_address LIKE ? OR remarks LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam, searchParam);
    }

    // 排序
    sql += ' ORDER BY created_at DESC';

    // 分页
    const offset = (parseInt(page) - 1) * parseInt(limit);
    sql += ` LIMIT ${parseInt(limit)} OFFSET ${offset}`;

    const devices = await query(sql, params);

    // 获取总数
    let countSql = 'SELECT COUNT(*) as total FROM devices WHERE 1=1';
    const countParams = [];
    
    if (status && status !== 'all') {
      countSql += ' AND status = ?';
      countParams.push(status);
    }
    
    if (search) {
      countSql += ' AND (device_name LIKE ? OR device_id LIKE ? OR ip_address LIKE ? OR remarks LIKE ?)';
      const searchParam = `%${search}%`;
      countParams.push(searchParam, searchParam, searchParam, searchParam);
    }

    const [{ total }] = await query(countSql, countParams);

    res.json({
      success: true,
      data: devices,
      pagination: {
        current_page: parseInt(page),
        per_page: parseInt(limit),
        total: total,
        total_pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('获取设备列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取设备列表失败',
      error: error.message
    });
  }
});

// 获取单个设备
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const devices = await query('SELECT * FROM devices WHERE id = ?', [id]);
    
    if (devices.length === 0) {
      return res.status(404).json({
        success: false,
        message: '设备不存在'
      });
    }

    res.json({
      success: true,
      data: devices[0]
    });
  } catch (error) {
    console.error('获取设备详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取设备详情失败',
      error: error.message
    });
  }
});

// 创建设备
router.post('/', async (req, res) => {
  try {
    const {
      device_id,
      device_name,
      ip_address,
      mac_address,
      system_info,
      remarks,
      order_number
    } = req.body;

    // 验证必填字段
    if (!device_id || !device_name || !ip_address) {
      return res.status(400).json({
        success: false,
        message: '设备ID、设备名称和IP地址为必填项'
      });
    }

    // 检查设备ID是否已存在
    const existingDevices = await query('SELECT id FROM devices WHERE device_id = ?', [device_id]);
    if (existingDevices.length > 0) {
      return res.status(400).json({
        success: false,
        message: '设备ID已存在'
      });
    }

    const sql = `
      INSERT INTO devices (
        device_id, device_name, ip_address, mac_address,
        system_info, remarks, order_number, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'offline', NOW(), NOW())
    `;

    const params = [
      device_id,
      device_name,
      ip_address,
      mac_address ?? null,
      system_info ?? null,
      remarks ?? null,
      order_number ?? null
    ];

    const result = await query(sql, params);

    res.status(201).json({
      success: true,
      message: '设备创建成功',
      data: {
        id: result.insertId,
        device_id,
        device_name
      }
    });
  } catch (error) {
    console.error('创建设备失败:', error);
    res.status(500).json({
      success: false,
      message: '创建设备失败',
      error: error.message
    });
  }
});

// 更新设备
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      device_name,
      ip_address,
      mac_address,
      system_info,
      remarks,
      order_number,
      status
    } = req.body;

    console.log('更新设备请求:', { id, body: req.body });

    // 检查设备是否存在
    const existingDevices = await query('SELECT id FROM devices WHERE id = ?', [id]);
    if (existingDevices.length === 0) {
      return res.status(404).json({
        success: false,
        message: '设备不存在'
      });
    }

    const sql = `
      UPDATE devices SET
        device_name = ?, ip_address = ?, mac_address = ?,
        system_info = ?, remarks = ?, order_number = ?, status = ?, updated_at = NOW()
      WHERE id = ?
    `;

    const params = [
      device_name ?? null,
      ip_address ?? null,
      mac_address ?? null,
      system_info ?? null,
      remarks ?? null,
      order_number ?? null,
      status ?? 'offline',
      id
    ];

    await query(sql, params);

    res.json({
      success: true,
      message: '设备更新成功'
    });
  } catch (error) {
    console.error('更新设备失败:', error);
    console.error('错误详情:', {
      message: error.message,
      code: error.code,
      sql: error.sql,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage
    });
    res.status(500).json({
      success: false,
      message: '更新设备失败',
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? {
        code: error.code,
        sqlState: error.sqlState,
        sqlMessage: error.sqlMessage
      } : undefined
    });
  }
});

// 删除设备
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // 检查设备是否存在
    const existingDevices = await query('SELECT id FROM devices WHERE id = ?', [id]);
    if (existingDevices.length === 0) {
      return res.status(404).json({
        success: false,
        message: '设备不存在'
      });
    }

    await query('DELETE FROM devices WHERE id = ?', [id]);

    res.json({
      success: true,
      message: '设备删除成功'
    });
  } catch (error) {
    console.error('删除设备失败:', error);
    res.status(500).json({
      success: false,
      message: '删除设备失败',
      error: error.message
    });
  }
});

// 获取设备统计
router.get('/stats/summary', async (req, res) => {
  try {
    const totalQuery = 'SELECT COUNT(*) as total FROM devices';
    const onlineQuery = 'SELECT COUNT(*) as online FROM devices WHERE status = "online"';
    const offlineQuery = 'SELECT COUNT(*) as offline FROM devices WHERE status = "offline"';

    const [totalResult] = await query(totalQuery);
    const [onlineResult] = await query(onlineQuery);
    const [offlineResult] = await query(offlineQuery);

    const total = totalResult.total;
    const online = onlineResult.online;
    const offline = offlineResult.offline;
    const onlineRate = total > 0 ? ((online / total) * 100).toFixed(1) : 0;

    res.json({
      success: true,
      data: {
        total,
        online,
        offline,
        onlineRate: parseFloat(onlineRate)
      }
    });
  } catch (error) {
    console.error('获取设备统计失败:', error);
    res.status(500).json({
      success: false,
      message: '获取设备统计失败',
      error: error.message
    });
  }
});

// 更新设备心跳
router.post('/:id/heartbeat', async (req, res) => {
  try {
    const { id } = req.params;
    const { cpu_usage, memory_usage, disk_usage, temperature, uptime } = req.body;

    const sql = `
      UPDATE devices SET
        status = 'online',
        last_heartbeat = NOW(),
        cpu_usage = ?,
        memory_usage = ?,
        disk_usage = ?,
        temperature = ?,
        uptime = ?,
        updated_at = NOW()
      WHERE id = ?
    `;

    const params = [
      cpu_usage ?? null,
      memory_usage ?? null,
      disk_usage ?? null,
      temperature ?? null,
      uptime ?? null,
      id
    ];

    const result = await query(sql, params);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: '设备不存在'
      });
    }

    res.json({
      success: true,
      message: '心跳更新成功'
    });
  } catch (error) {
    console.error('更新设备心跳失败:', error);
    res.status(500).json({
      success: false,
      message: '更新设备心跳失败',
      error: error.message
    });
  }
});

module.exports = router;