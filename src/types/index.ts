export interface ITaskData {
    weekTotal:number
    monthTotal:number
    total:number
    tasks:ITask[]
}

export interface ITask {
    id:string
    title:string
    startTime:number
    totalTime:number
    userId:string
    endTime:number
    status:ITaskStatus
}

export type ITaskStatus = 'unstarted' | 'in-progress' |'paused'