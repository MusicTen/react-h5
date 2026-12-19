import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './index.module.scss'

export default function RentAdd() {
  const [preview, setPreview] = useState(null)

  function showPreview(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setPreview({
      community: data.get('community').trim(),
      type: data.get('type'),
      rent: Number(data.get('rent'))
    })
  }

  return (
    <main className={styles.page}>
      <header>
        <Link to="/home" replace>返回首页</Link>
        <h1>去出租</h1>
      </header>
      <p>仅供预览，信息不会上传或保存。</p>
      <form autoComplete="off" onSubmit={showPreview} onChange={() => setPreview(null)}>
        <label>
          小区名称
          <input name="community" required maxLength={50} pattern=".*\S.*"
            title="请填写小区名称" placeholder="例如，阳光花园" />
        </label>
        <label>
          出租方式
          <select name="type">
            <option>整租</option>
            <option>合租</option>
          </select>
        </label>
        <label>
          月租金（元）
          <input name="rent" type="number" inputMode="numeric" min="1" max={Number.MAX_SAFE_INTEGER} step="1"
            required placeholder="请输入每月租金" />
        </label>
        <button type="submit">预览房源</button>
      </form>
      <div role="status">
        {preview && (
          <section>
            <h2>{preview.type} · {preview.community}</h2>
            <strong>{preview.rent} 元/月</strong>
          </section>
        )}
      </div>
    </main>
  )
}
