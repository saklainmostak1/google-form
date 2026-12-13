
// if (typeof window !== 'undefined') {
//     const usersId = localStorage.getItem('userId');
//     getAllSideNavDataAllUserWise(usersId).then(data => {
//       // console.log (data);
//     });
//   }
// get All Admin Data 
export const getAllAdminData = async () => {
    const response = await fetch(`https://foundationapi.nexpabd.com/Admin/allAdmin`)
    const data = await response.json()
    return data
}
export const getAllSideNavData = async () => {
    const response = await fetch(`https://foundationapi.nexpabd.com/Admin/group-names-id`)
    const data = await response.json()
    return data
}

// export const getAllSideNavDataAllUserWise = async () => {
//     const response = await fetch(`https://foundationapi.nexpabd.com/Admin/module_info/module_info_all/${usersId}/role`)
//     const data = await response.json()
//     return data
// }

// get All user Data 
export const getAllUserData = async () => {
    const response = await fetch(`https://foundationapi.nexpabd.com/user/allUser`)
    const data = await response.json()
    return data
}

// get All user role Data 
export const getUserRoleData = async () => {
    const response = await fetch(`https://foundationapi.nexpabd.com/users/role_all`)
    const data = await response.json()
    return data
}

export const getApiUrl =  async () => {

    const front_path = await `https://foundationapi.nexpabd.com/`

    const url = await { front_path: front_path }

    return url
}

// export const getApiUrl =   () => {

//     const front_path =  `https://foundationapi.nexpabd.com/`

//     const url =  { front_path: front_path }

//     return url
// }



