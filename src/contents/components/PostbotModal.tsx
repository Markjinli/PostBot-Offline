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
 * MODIFIED: PostBot-Offline fork — offline mode with local platform selection & direct publish.
 * No server login required. See NOTICE file for details.
 */
import { computed, defineComponent, h, ref, reactive } from 'vue'
import { Button, Modal, Avatar, Checkbox, Space, message } from 'ant-design-vue'
import { SyncOutlined } from '@ant-design/icons-vue';

import PostbotFloatButton from './PostbotFloatButton';

import { getReaderData } from '~media/parser'

import { state } from './postbot.data';

import iconUrl from "~assets/icon.png";

import { POSTBOT_ACTION } from '~message/postbot.action';

export default defineComponent({
  name: 'PostbotModal',
  setup() {
    const contentData = ref({});
    const content = ref('');
    const title = ref('');

    const availablePlatforms = ref([]);
    const selectedPlatforms = ref([]);
    const isPublishing = ref(false);

    // Fetch platform list from background
    const fetchPlatforms = () => {
      chrome.runtime.sendMessage(
        { type: 'request', action: POSTBOT_ACTION.PLATFORM_LIST, data: { type: 'article' } },
        (response) => {
          if (response?.platforms) {
            const platforms = Object.values(response.platforms);
            availablePlatforms.value = platforms;
            // Auto-select all enabled platforms by default
            selectedPlatforms.value = platforms
              .filter(p => p.status === 'enabled')
              .map(p => p.code);
          }
        }
      );
    };

    // Click the float button — skip login, open modal directly
    const handleClick = () => {
      fetchPlatforms();
      state.isModalVisible = true;
    }

    // Close modal
    const handleCancel = () => {
      state.isModalVisible = false;
    }

    // Publish directly to selected platforms without opening exmay.com
    const onOk = () => {
      if (selectedPlatforms.value.length === 0) {
        message.warning('请至少选择一个发布平台');
        return;
      }

      isPublishing.value = true;

      chrome.runtime.sendMessage({
        type: 'request',
        action: POSTBOT_ACTION.PUBLISH_NOW,
        data: {
          ...contentData.value,
          mediaType: 'article',
          platformCodes: selectedPlatforms.value,
        }
      });

      message.success(`正在发布到 ${selectedPlatforms.value.length} 个平台...`);
      state.isModalVisible = false;
      isPublishing.value = false;
    }

    const getContent = () => {
      const data = getReaderData();
      contentData.value = data;
      title.value = data?.title;
      return data?.content + '<style>img { max-width: 100%; } </style>';
    }

    const onPlatformChange = (checkedValues) => {
      selectedPlatforms.value = checkedValues;
    };

    return () =>
      h('div', {
        style: {
          width: '100%',
          height: '100%',
        }
      }, [
        state.showFlowButton ? h(PostbotFloatButton, { onClick: handleClick }) : null,
        state.isModalVisible ?
          h(Modal, {
            open: state.isModalVisible,
            onCancel: handleCancel,
            destroyOnClose: true,
            okText: isPublishing.value ? '发布中...' : `同步到 ${selectedPlatforms.value.length} 个平台`,
            cancelText: '取消',
            width: '80vw',
            wrapClassName: 'em-ui-postbot-modal',
            bodyStyle: {
              height: '70vh',
            },
            okButtonProps: {
              icon: h(SyncOutlined),
              disabled: selectedPlatforms.value.length === 0,
              loading: isPublishing.value,
              style: {
                backgroundColor: '#722ed1',
              }
            },
            onOk: onOk,
            zIndex: 1000000,
          }, {
            title: () => h('div', {}, [
              h('div', {
                style: { position: 'absolute' }
              }, [
                h(Avatar, {
                  src: iconUrl,
                  size: 26,
                }),
                h('span', {
                  style: {
                    color: '#722ed1',
                    display: 'inline-block',
                    marginLeft: '5px',
                  }
                }, 'PostBot 离线模式'),
              ]),
              h('div', {
                style: {
                  textAlign: 'center',
                  color: '#722ed1',
                }
              }, '内容预览'),
              h('div', {
                style: {
                  textAlign: 'center',
                  marginTop: '10px',
                  fontSize: '12px',
                  color: '#999',
                }
              }, `${title.value}`)
            ]),
            default: () =>
              h('div', {
                style: {
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }
              }, [
                h('iframe', {
                  srcdoc: getContent(),
                  width: '100%',
                  height: '100%',
                  frameborder: '0',
                  style: { flex: 1, minHeight: 0 }
                }),
                h('div', {
                  style: {
                    padding: '12px 0',
                    borderTop: '1px solid #f0f0f0',
                    marginTop: '8px',
                  }
                }, [
                  h('div', {
                    style: {
                      fontSize: '13px',
                      fontWeight: 'bold',
                      color: '#722ed1',
                      marginBottom: '8px',
                    }
                  }, '选择发布平台（无需登录，直接本地发布）:'),
                  h(Checkbox.Group, {
                    value: selectedPlatforms.value,
                    onChange: onPlatformChange,
                    style: { width: '100%' }
                  }, () =>
                    h('div', {
                      style: {
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      }
                    }, availablePlatforms.value.map(platform =>
                      h(Checkbox, {
                        key: platform.code,
                        value: platform.code,
                        style: {
                          marginRight: '12px',
                        }
                      }, () => platform.platformName || platform.name)
                    ))
                  ),
                ]),
              ])
          }) : null
      ])
  }
})
