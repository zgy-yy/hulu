// 面板类型
export type Plate = {
    bannerAdKey: string;           // 顶部广告位key
    contentType: number;           // 内容类型
    filterChannelBootad: boolean;  // 是否过滤频道开机广告
    isUpload: number;              // 是否可上传
    personalityFlag: number;       // 个性化标识
    plateId: number;               // 板块ID
    plateName: string;             // 板块名称
    plateOrder: number;            // 板块排序
    plateType: number;             // 板块类型
    presetFlag: number;            // 预设标识
    supportBanner: boolean;        // 是否支持Banner
    supportSearch: boolean;        // 是否支持搜索
    topAdKey: string;              // 顶部广告key
};

// 模块内容类型（T为内容项类型）
export type ModuleInfo<T = VideoInfo[]> = {
    contentList: T;                // 内容列表
    coverType: number;             // 封面类型
    moduleAdKey: string | null;    // 模块广告key
    moduleId: number;              // 模块ID
    moduleName: string;            // 模块名称
    moduleOrder: number;           // 模块排序
    moduleType: number;            // 模块类型
    supportHead: boolean;          // 是否支持头部
    vodType: number;               // 视频类型
};

// 视频信息类型
export type VideoInfo = {
    alias: string | null;          // 别名
    canDownload: boolean | null;   // 是否可下载
    commentCount: number | null;   // 评论数
    coverAddr: string | null;      // 封面地址
    coverType: number;             // 封面类型
    cup: string | null;            // 奖杯信息
    dimension: string | null;      // 维度
    doubanScore: number | null;    // 豆瓣评分
    duration: number;              // 时长（秒）
    episodeState: number;          // 剧集状态
    episodeTotalCount: number;     // 总集数
    episodeUploadCount: number;    // 已上传集数
    favoritesCount: number;        // 收藏数
    feeType: number | null;        // 付费类型
    flowAdKey: string | null;      // 流广告key
    focus: string;                 // 简介
    focusH: string;                // 横版简介
    fullDuration: number | null;   // 完整时长
    gmtModified: string | null;    // 修改时间
    hasGif: number;                // 是否有GIF
    id: number;                    // 视频ID
    imgLocationType: number;       // 图片位置类型
    isFree: number;                // 是否免费
    isLike: boolean;               // 是否点赞
    isShow: number;                // 是否展示
    lastPeriod: string | null;     // 最近一期
    likeCount: number | null;      // 点赞数
    likeNum: number;               // 点赞数量
    limitTime: number;             // 限时
    noLikeNum: number;             // 不喜欢数量
    orderNum: number;              // 排序号
    playAddr: string | null;       // 播放地址
    playNum: number;               // 播放次数
    positions: string | null;      // 位置
    previewGif_rid?: string;        // 预览GIF资源ID
    price: number | null;          // 价格
    rotate: number | null;         // 旋转角度
    title: string;                 // 标题
    topOneType: string;            // 一级分类
    type: number;                  // 类型
    upId: number;                  // 上传者ID
    upTime: number;                // 上传时间
    upUser: string | null;         // 上传者
    vodImgRs: {                    // 视频图片资源
        cycleLarge: string | null;     // 大图
        horizontalLarge: string;       // 横版大图
        horizontalPath: string;        // 横版路径
        verticalLarge: string;         // 竖版大图
        verticallyPath: string;        // 竖版路径
    };
    vodLocationType: number;       // 视频位置类型
    vodNum: number;                // 视频数量
    vodTagMaps: any;               // 视频标签映射
    yearBirth: number | null;      //
};
