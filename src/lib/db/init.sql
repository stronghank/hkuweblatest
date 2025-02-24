-- 如果数据库存在则删除
IF EXISTS (SELECT name FROM sys.databases WHERE name = 'hkuwebcatalog')
BEGIN
    ALTER DATABASE [hkuwebcatalog] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE [hkuwebcatalog];
END
GO

CREATE DATABASE [hkuwebcatalog];
GO

USE [master];
GO

-- 创建登录账号
CREATE LOGIN [hkuwebcatalog] WITH 
    PASSWORD = 'hkuwebcatalog',
    DEFAULT_DATABASE = [hkuwebcatalog],
    CHECK_EXPIRATION = OFF,
    CHECK_POLICY = OFF;
GO

USE [hkuwebcatalog];
GO

-- 创建数据库用户
CREATE USER [hkuwebcatalog] FOR LOGIN [hkuwebcatalog];
GO

-- 将用户添加到数据库角色
ALTER ROLE db_datareader ADD MEMBER [hkuwebcatalog];
ALTER ROLE db_datawriter ADD MEMBER [hkuwebcatalog];
ALTER ROLE db_ddladmin ADD MEMBER [hkuwebcatalog];
ALTER ROLE db_owner ADD MEMBER [hkuwebcatalog];
GO