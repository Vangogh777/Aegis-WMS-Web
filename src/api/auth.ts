import request from './request'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  user: {
    id: number
    username: string
    realName: string
    roleType: string
  }
}

// 登录 - 前端模拟登录，后端暂无登录接口
export function login(data: LoginParams): Promise<any> {
  // 模拟登录验证
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.username === 'admin' && data.password === 'lcyfgl2018!!') {
        resolve({
          code: 200,
          data: {
            token: 'mock_token_' + Date.now(),
            user: {
              id: 1,
              username: 'admin',
              realName: '系统管理员',
              roleType: 'admin'
            }
          }
        })
      } else {
        reject({ message: '用户名或密码错误' })
      }
    }, 500)
  })
}

export function logout(): Promise<any> {
  return Promise.resolve()
}
