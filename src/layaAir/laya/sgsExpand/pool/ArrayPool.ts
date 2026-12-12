import { ClassUtils } from "../../utils/ClassUtils";

/**桥接业务层 - ArrayPool */
export class ArrayPool
{
    private static _arrayPool:any;
    public static Get():Array<any>
    {
        if (!this._arrayPool)
            this._arrayPool = ClassUtils.getClass("ArrayPool");
        return this._arrayPool ? this._arrayPool.Get() : [];
    }

    public static Release(array:any[])
    {
        if (array)
        {
            if (!this._arrayPool)
                this._arrayPool = ClassUtils.getClass("ArrayPool");
            this._arrayPool && this._arrayPool.Release(array);
        }
    }
}