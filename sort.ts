export function simpleSort(arr:number[],order:'asc'|'desc' = 'asc') { 
        const sortedArr = [...arr]; 
        for (let i = 0; i < sortedArr.length; i++){
            for (let j = 0; j < sortedArr.length - i-1; j++){
                const swap = (order === 'asc' && sortedArr[j] > sortedArr[j+1]) || (order ==='desc'&& sortedArr[j] < sortedArr[j+1])
                if (swap){
                    [sortedArr[j], sortedArr[j+1]] = [sortedArr[j+1], sortedArr[j]];
                }
            }
        }  
        return sortedArr;
    }