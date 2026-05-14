/**
 * Copyright (c) 2025-2099 GitCoffee All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * MODIFIED: PostBot-Offline fork — mock login/offline mode, no server required.
 * See NOTICE file for details.
 */
import { getPostBotBaseUrl } from "~config/config";
import { getHeaders } from "../index";

export const isLoginApi = async(params) => {
    return { data: { login: true } };
}

export const userInfoApi = async(params) => {
  return {
    data: {
      nickname: 'PostBot (离线模式)',
      avatarUrl: 'https://cdn.exmay.com/exmay/exmay-app/static/images/postbot_logo.png',
      profile: '本地发布 — 无需登录',
    }
  };
}