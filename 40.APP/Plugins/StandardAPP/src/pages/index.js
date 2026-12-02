import * as React from 'react';
import { Button } from 'antd';
import Inherit from './App/Inherit';
export default class Hello extends Inherit {

    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }
            }>
             <div>
             {/* 深圳市博敏电子有限公司 */}
              {/* 深圳市前海中软信息技术有限公司  CI.MOM.V6.0 */}
              </div >
              {/* <div>
              博敏电子有限公司
              </div > */}
              {/* <div>
              龙南鼎泰电子制造运营管理
              </div > */}
            </div >
        
        );
    }


}
 