# Research Data Collaboration Web Catalogue

A new data catalogue aimed at making HKUMed research datasets more accessible to the wider scientific community.

## Installation

```bash
git clone http://gitlab.med.hku.hk/hankli/hkuwebcatalog
cd hkuwebcatalog
docker build -t catalog-docker .
docker-compose up -d
```


### Development
HKUMedRA 配置文档

- 配置结构概览
- UI 配置 `config.ui`
  - 不同页面配置
    - 首页 `pages.home`
    - 数据页面 `pages.collection`
    - 数据管理页面 `pages.source`
    - 联系页面 `pages.contact`
- 功能特性配置
  - 搜索
  - 分页
- API 配置


```typescript
interface AppConfig {
    ui: {
        pages: {
            home: {
                title: string;
                subtitle: string;
            };
            collection: {
                title: string;
                subtitle: string;
                defaultColumns: ColumnConfig[];
            };
            source: {
                title: string;
                subtitle: string;
            };
            contact: {};
        };
    };
    features: {
        search: {
            debounceDelay: number;
            threshold: number;
            distance: number;
        };
        pagination: {
            itemsPerPage: number;
        };
    };
    api: {};
}
```


