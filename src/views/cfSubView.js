function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 渲染 CF 优选订阅 Tab 页面与抽屉组件 HTML
export function renderCfSubTab(origin, subToken, cfGroups, sources) {
  return `
    <!-- 视图 2: CF 优选订阅管理 -->
    <section class="tab-content" id="tab-cf-sub">
      <div class="section-card">
        <div class="section-header">
          <h2 class="section-title">⚡ CF 优选订阅列表</h2>
          <button class="btn-action btn-success" onclick="openAddCfGroupModal()">+ 添加优选订阅</button>
        </div>
        <p class="section-desc">支持创建多个不同用途的 CF 优选订阅，每个订阅可独立指定基础 VLESS 模板节点、关联优选接口源及访问次数限制。</p>

        <!-- 批量操作工具栏 -->
        <div class="batch-toolbar" id="cf-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>☑️ 已选中 <strong id="cf-selected-count">0</strong> 个优选订阅</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('cf')">取消选择</button>
            <button type="button" class="btn-action btn-danger" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeleteCfGroups()">🗑️ 批量删除选中</button>
          </div>
        </div>

        <!-- CF 优选订阅表格 -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="cf-check-all" onchange="toggleAllCheckboxes('cf', this.checked)" title="全选 / 反选当前页" />
                </th>
                <th style="min-width: 260px;">独立直连订阅链接</th>
                <th style="width: 170px; white-space: nowrap;">访问限制 (已访问 / 上限)</th>
                <th style="min-width: 140px; white-space: nowrap;">订阅备注 / 名称</th>
                <th style="width: 240px; text-align: right; white-space: nowrap;">操作</th>
              </tr>
            </thead>
            <tbody id="cf-table-body">
              ${cfGroups.length === 0 ? `
                <tr>
                  <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 36px;">
                    暂无独立 CF 优选订阅，点击右上角 “+ 添加优选订阅” 创建个性化优选订阅组
                  </td>
                </tr>
              ` : cfGroups.map((g, idx) => {
                const directSubUrl = `${origin}/${g.id}${subToken ? `?token=${encodeURIComponent(subToken)}` : ''}`;
                const maxLimit = (g.maxViews !== undefined && g.maxViews !== null && g.maxViews > 0) ? g.maxViews : 0;
                const currentViews = g.views || 0;
                const safeName = escapeHtml(g.name || '未命名优选订阅');
                const safeId = escapeHtml(g.id);
                const fixedCount = g.fixedHosts
                  ? g.fixedHosts.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#') && !l.startsWith('//') && !l.startsWith(';')).length
                  : 0;
                const useApi = g.useApiSources !== false;
                const customSourceCount = Array.isArray(g.sources) ? g.sources.length : 0;
                return `
                  <tr class="cf-table-row" data-index="${idx}" data-id="${safeId}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox cf-row-checkbox" value="${safeId}" onchange="updateBatchSelection('cf')" />
                    </td>
                    <td>
                      <div class="copy-box" style="gap: 6px;">
                        <input type="text" class="copy-input" id="cf-link-${idx}" value="${escapeHtml(directSubUrl)}" readonly style="padding: 6px 10px; font-size: 12px; width: 100%; min-width: 160px;" />
                        <button class="btn-action" style="height: 32px; padding: 0 10px; font-size: 12px; flex-shrink: 0;" onclick="copyText('cf-link-${idx}')">📋 复制</button>
                      </div>
                    </td>
                    <td style="white-space: nowrap;">
                      ${maxLimit > 0 ? `
                        <span class="node-count-badge badge-limit">
                          🔥 ${currentViews} / ${maxLimit} 次
                        </span>
                      ` : `
                        <span class="node-count-badge badge-unlimited">
                          ♾️ 无限制 (${currentViews} 次)
                        </span>
                      `}
                    </td>
                    <td style="font-weight: 600; color: var(--text-title); font-size: 14px;" title="${safeName}">
                      <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                        <span>${safeName}</span>
                        ${fixedCount > 0 ? `
                          <span class="node-count-badge" style="background: #fef3c7; color: #b45309; font-size: 11px;" title="当前订阅组已固定 ${fixedCount} 行 IP/域名">
                            📌 ${fixedCount} 个固定
                          </span>
                        ` : ''}
                        ${!useApi ? `
                          <span class="node-count-badge" style="background: #f3e8ff; color: #7e22ce; font-size: 11px;" title="仅使用固定 IP/域名，不请求外部 API 接口">
                            🎯 仅固定
                          </span>
                        ` : (customSourceCount > 0 ? `
                          <span class="node-count-badge" style="background: #eef2ff; color: #4338ca; font-size: 11px;" title="该订阅已独立配置 ${customSourceCount} 个优选接口源">
                            📡 ${customSourceCount} 个独立源
                          </span>
                        ` : '')}
                        ${g.allowedCountries && g.allowedCountries.length > 0 ? `
                          <span class="node-count-badge" style="background: #e0f2fe; color: #0369a1; font-size: 11px;" title="仅开放指定国家: ${escapeHtml(g.allowedCountries.join(', '))}">
                            🌍 ${escapeHtml(g.allowedCountries.join(', '))}
                          </span>
                        ` : ''}
                      </div>
                    </td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div class="table-actions">
                        <button class="btn-action btn-purple" style="height: 32px; padding: 0 10px; font-size: 12px;" onclick="testCfGroup('${safeId}')">🧪 测试</button>
                        <button class="btn-action btn-secondary" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="openEditCfGroupModal('${safeId}')">✏️ 编辑</button>
                        <button class="btn-action btn-danger" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="deleteCfGroup('${safeId}')">🗑️ 删除</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
          <div class="table-pagination" id="cf-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>

    <!-- 添加/编辑 CF 优选订阅抽屉 (从右侧滑出) -->
    <div class="drawer-overlay" id="cf-group-modal">
      <div class="drawer-content">
        <div class="drawer-header">
          <h3 id="modal-cf-group-title">添加新 CF 优选订阅</h3>
          <button class="drawer-close" onclick="closeCfGroupModal()">&times;</button>
        </div>
        <form onsubmit="submitCfGroupForm(event)" novalidate style="display: flex; flex-direction: column; flex: 1; height: calc(100% - 65px);">
          <input type="hidden" id="form-cf-group-id" />
          <div class="drawer-body">
            <div class="form-field">
              <label>订阅名称 / 备注 (最多30字):</label>
              <input type="text" id="form-cf-group-name" class="form-input" placeholder="例如: 极速 4K 优选专线 / 移动专享优选" maxlength="30" required />
            </div>
            <div class="form-field">
              <label>最大访问次数限制 (1~999 次，达到次数后自动物理销毁该订阅，0 或留空表示不限制):</label>
              <input type="number" id="form-cf-group-max-views" class="form-input" min="0" max="999" placeholder="0 (不限制) 或输入 1 ~ 999" />
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label style="margin-bottom: 0;">开放国家/地区 IP (可选，留空则继承全局配置):</label>
                <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'CN')">+CN</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'HK')">+HK</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'MO')">+MO</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'TW')">+TW</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'JP')">+JP</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'SG')">+SG</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'US')">+US</button>
                  <button type="button" class="btn-action btn-danger" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="clearInput('form-cf-group-allowed-countries')">清空</button>
                </div>
              </div>
              <input type="text" id="form-cf-group-allowed-countries" class="form-input" placeholder="例如: CN, HK, JP (留空继承全局安全配置)" />
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                <span>💡 允许访问此订阅的 IP 地区代码，多个以逗号分隔；留空则使用全局订阅安全配置</span>
              </div>
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="margin-bottom: 0;">基础 VLESS 模板节点 (支持标准格式与 Base64/小火箭等客户端格式):</label>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('form-cf-group-base')">📋 粘贴</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('form-cf-group-base')">清空</button>
                </div>
              </div>
              <textarea class="form-textarea" style="min-height: 110px; margin-bottom: 6px;" id="form-cf-group-base" placeholder="在此粘贴该优选订阅专用的基础 vless:// 节点链接...（支持标准格式及 Base64 格式，留空则使用全局基础节点）"></textarea>
              <div style="font-size: 12px; color: var(--text-muted); padding: 0 2px;">
                <span>💡 优选 IP 将自动提取并替换模板节点的服务器地址与端口，保留全部传输与伪装参数</span>
              </div>
            </div>

            <!-- 固定优选 IP / 域名 (当前分组专属) -->
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="margin-bottom: 0;">固定优选 IP / 域名 (当前分组专属，可选):</label>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('form-cf-group-fixed-hosts')">📋 粘贴</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('form-cf-group-fixed-hosts')">清空</button>
                </div>
              </div>
              <textarea id="form-cf-group-fixed-hosts" class="form-textarea" style="min-height: 120px; margin-bottom: 6px; font-family: monospace; font-size: 12px; line-height: 1.6;" placeholder="一行一个已知的优选 IP 或域名，支持端口与备注：&#10;104.16.132.229&#10;1.0.0.1:8443#香港优选&#10;[2606:4700::1]:443#IPv6节点&#10;cf.example.com#优选域名&#10;cdn.example.com:2053#移动专线&#10;173.245.48.0/20" oninput="updateCfFixedHostsStats()"></textarea>
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-muted); padding: 0 2px; gap: 8px;">
                <span>💡 支持 IPv4、IPv6、CIDR 及域名（支持 <code>:端口</code> 与 <code>#备注</code>），固定后优先生成节点</span>
                <span id="cf-fixed-hosts-stats" style="color: var(--code-color); font-family: monospace; font-weight: 600; white-space: nowrap;">0 个字符 | 0 行</span>
              </div>
            </div>

            <!-- 优选 IP 接口源配置 (多行文本域批量配置) -->
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                  <label style="margin-bottom: 0;">优选 IP 接口源配置 (当前分组独立配置):</label>
                  <label style="display: inline-flex; align-items: center; gap: 5px; margin-bottom: 0; font-size: 12px; font-weight: 600; color: var(--text-title); cursor: pointer;">
                    <input type="checkbox" id="form-cf-group-use-api" checked onchange="toggleCfApiSourcesState()" style="width: 15px; height: 15px; cursor: pointer;" />
                    <span>启用 API 接口源拉取</span>
                  </label>
                </div>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('global-sources-text')">📋 粘贴</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('global-sources-text')">清空</button>
                </div>
              </div>
              <textarea id="global-sources-text" class="form-textarea" style="min-height: 140px; font-family: monospace; font-size: 12px; line-height: 1.6;" placeholder="CF-IPv4,https://www.cloudflare.com/ips-v4/&#10;CF-IPv6,https://www.cloudflare.com/ips-v6/&#10;CF官方,https://api.cloudflare.com/client/v4/ips&#10;优质反代,https://ipdb.api.030101.xyz/?type=bestproxy&country=true&#10;CFv4反代,https://ipdb.api.030101.xyz/?type=cfv4;proxy&#10;Wetest优选,https://www.wetest.vip/api/cf2dns/get_cloudflare_ip?key=o1zrmHAF&type=v4">${sources.map(s => (s.content ? (s.name ? `${s.name},${s.content}` : s.content) : (s.name && !s.name.startsWith('源-') && !s.name.startsWith('优选源') ? `${s.name},${s.url}` : s.url))).join('\n')}</textarea>
              <div id="cf-api-sources-hint" style="font-size: 12px; color: var(--text-muted); padding: 0 2px;">
                <span>💡 一行一个接口源（格式：<code>名称,URL</code> 或单纯 <code>URL</code>，也支持直接填写 IP/域名）。如只需上方固定 IP/域名，可取消勾选“启用 API 接口源拉取”</span>
              </div>
            </div>
          </div>
          <div class="drawer-footer">
            <button type="button" class="btn-action btn-purple" id="btn-test-modal-nodes" onclick="testModalCfNodes()">🧪 测试生成节点</button>
            <button type="button" class="btn-action btn-secondary" onclick="closeCfGroupModal()">取消</button>
            <button type="submit" class="btn-action btn-success">💾 保存优选订阅</button>
          </div>
        </form>
      </div>
    </div>
  `;
}
