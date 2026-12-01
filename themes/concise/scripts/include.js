const fs = require('fs');
const path = require('path');

hexo.extend.helper.register('include', function (options) {
  const baseDir = path.resolve(hexo.theme.base);
  const filepath = path.resolve(baseDir, options.path);

  // 防止 path 参数穿越主题目录
  if (!filepath.startsWith(baseDir + path.sep)) {
    console.warn(`Include path out of theme dir: ${options.path}`);
    return '';
  }

  let content = '';
  try {
    content = fs.readFileSync(filepath, 'utf8');

    if (!content) {
      console.warn(`Include file empty: ${options.path}`);
    }
  } catch (e) {
    console.warn(`Include file '${options.path}' not found.`);
  }

  return content;
});
